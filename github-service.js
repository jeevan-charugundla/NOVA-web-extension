// Modular GitHub OAuth Device Flow & REST API Service
// Never embeds a Client Secret; stores tokens only in chrome.storage.local.

const GITHUB_CLIENT_ID = "Ov23lie50GzT0XpGAkL8";
const GITHUB_SCOPES = "read:user repo";

const GitHubService = {
  async startDeviceFlow() {
    const body = new URLSearchParams({
      client_id: GITHUB_CLIENT_ID,
      scope: GITHUB_SCOPES
    });
    const res = await fetch("https://github.com/login/device/code", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: body.toString()
    });
    if (!res.ok) {
      throw new Error(`GitHub Device Flow error (${res.status})`);
    }
    const data = await res.json();
    if (data.error) {
      throw new Error(data.error_description || data.error);
    }
    return data; // { device_code, user_code, verification_uri, expires_in, interval }
  },

  async pollForToken(deviceCode, initialInterval = 5, signal) {
    let intervalMs = Math.max(5, initialInterval) * 1000;

    while (!signal?.aborted) {
      await new Promise((resolve, reject) => {
        const t = setTimeout(resolve, intervalMs);
        signal?.addEventListener("abort", () => {
          clearTimeout(t);
          reject(new DOMException("Aborted", "AbortError"));
        }, { once: true });
      });

      const body = new URLSearchParams({
        client_id: GITHUB_CLIENT_ID,
        device_code: deviceCode,
        grant_type: "urn:ietf:params:oauth:grant-type:device_code"
      });

      const res = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: body.toString(),
        signal
      });

      if (!res.ok) {
        throw new Error(`Token endpoint returned ${res.status}`);
      }

      const data = await res.json();
      if (data.access_token) {
        return data.access_token;
      }

      if (data.error === "authorization_pending") {
        continue;
      }
      if (data.error === "slow_down") {
        intervalMs += 5000;
        continue;
      }
      if (data.error === "expired_token") {
        throw new Error("Verification code expired. Please try again.");
      }
      if (data.error === "access_denied") {
        throw new Error("Authorization was cancelled or denied.");
      }
      if (data.error) {
        throw new Error(data.error_description || data.error);
      }
    }
    throw new DOMException("Aborted", "AbortError");
  },

  async apiFetch(path, token) {
    const headers = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28"
    };
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(`https://api.github.com${path}`, { headers });
    const remaining = res.headers.get("X-RateLimit-Remaining");
    const resetEpoch = res.headers.get("X-RateLimit-Reset");

    if (res.status === 401) {
      const err = new Error("GitHub token expired or revoked. Please reconnect.");
      err.code = "UNAUTHORIZED";
      throw err;
    }
    if ((res.status === 403 || res.status === 429) && remaining === "0") {
      const resetTime = resetEpoch ? new Date(Number(resetEpoch) * 1000).toLocaleTimeString() : "soon";
      const err = new Error(`GitHub rate limit reached. Resets at ${resetTime}.`);
      err.code = "RATE_LIMIT";
      throw err;
    }
    if (!res.ok) {
      throw new Error(`GitHub API error (${res.status})`);
    }
    return {
      data: await res.json(),
      rateLimit: {
        remaining: remaining !== null ? Number(remaining) : null,
        reset: resetEpoch !== null ? Number(resetEpoch) : null
      }
    };
  },

  async fetchFullDashboardData({ token, username, period = "7d", selectedRepos = [] }) {
    // 1. User profile
    let user;
    if (token) {
      ({ data: user } = await this.apiFetch("/user", token));
    } else if (username) {
      ({ data: user } = await this.apiFetch(`/users/${encodeURIComponent(username)}`, null));
    } else {
      throw new Error("Not authenticated");
    }

    const login = user.login;

    // 2. Repositories (authenticated user gets private+public, public user gets public)
    const repoPath = token
      ? "/user/repos?sort=updated&per_page=30&affiliation=owner,collaborator"
      : `/users/${encodeURIComponent(login)}/repos?sort=updated&per_page=30`;

    const [{ data: repos }, { data: prsSearch }, { data: issuesSearch }, { data: events }] = await Promise.all([
      this.apiFetch(repoPath, token),
      this.apiFetch(`/search/issues?q=author:${encodeURIComponent(login)}+is:pr+is:open&per_page=1`, token),
      this.apiFetch(`/search/issues?q=author:${encodeURIComponent(login)}+is:issue+is:open&per_page=1`, token),
      this.apiFetch(`/users/${encodeURIComponent(login)}/events?per_page=15`, token)
    ]);

    // 3. Commits during selected period across selected (or top 5 recently updated) repos, deduplicated by SHA
    const days = period === "30d" ? 30 : 7;
    const sinceIso = new Date(Date.now() - days * 86400000).toISOString();
    const repoList = Array.isArray(repos) ? repos : [];
    const targetRepos = selectedRepos.length
      ? repoList.filter((r) => selectedRepos.includes(r.full_name))
      : repoList.slice(0, 5);

    const seenShas = new Set();
    await Promise.all(
      targetRepos.slice(0, 6).map(async (r) => {
        try {
          const { data: commits } = await this.apiFetch(
            `/repos/${r.full_name}/commits?author=${encodeURIComponent(login)}&since=${encodeURIComponent(sinceIso)}&per_page=100`,
            token
          );
          if (Array.isArray(commits)) {
            for (const c of commits) {
              if (c.sha) seenShas.add(c.sha);
            }
          }
        } catch {
          // Empty repo (409) or inaccessible repo: skip without breaking sync
        }
      })
    );

    return {
      profile: {
        login: user.login,
        name: user.name || user.login,
        bio: user.bio || "",
        avatar: user.avatar_url,
        publicRepos: user.public_repos ?? 0,
        followers: user.followers ?? 0,
        following: user.following ?? 0,
        url: user.html_url
      },
      repos: repoList.map((r) => ({
        fullName: r.full_name,
        name: r.name,
        description: r.description || "",
        language: r.language || "—",
        stars: r.stargazers_count ?? 0,
        forks: r.forks_count ?? 0,
        updatedAt: r.updated_at,
        isPrivate: Boolean(r.private),
        url: r.html_url
      })),
      stats: {
        period,
        commits: seenShas.size,
        prs: prsSearch?.total_count ?? 0,
        issues: issuesSearch?.total_count ?? 0
      },
      recentActivity: Array.isArray(events)
        ? events.slice(0, 8).map((ev) => ({
            type: ev.type,
            repo: ev.repo?.name || "",
            createdAt: ev.created_at
          }))
        : []
    };
  }
};
