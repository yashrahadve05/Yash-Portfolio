import { useEffect, useState } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { Code2, Github, RefreshCw } from "lucide-react";
import { SectionHeading } from "@/components/PortfolioUI";
import { useTheme } from "@/components/themeContext";
import { portfolioData } from "@/data/portfolio";

function useProfile(url) {
  const [attempt, setAttempt] = useState(0),
    [state, setState] = useState({ status: "loading", data: null });
  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    let active = true;
    setState({ status: "loading", data: null });
    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Profile unavailable");
        return response.json();
      })
      .then((data) => {
        if (data.errors || data.error) throw new Error("Profile unavailable");
        const counts = url.includes("api.github.com")
          ? [data.public_repos, data.followers]
          : [
              data.solvedProblem,
              data.easySolved,
              data.mediumSolved,
              data.hardSolved,
            ];
        if (!counts.every((value) => Number.isFinite(value) && value >= 0)) {
          throw new Error("Profile unavailable");
        }
        if (active) setState({ status: "success", data });
      })
      .catch(() => {
        if (active) setState({ status: "error", data: null });
      })
      .finally(() => clearTimeout(timeout));
    return () => {
      active = false;
      controller.abort();
      clearTimeout(timeout);
    };
  }, [url, attempt]);
  return { ...state, retry: () => setAttempt((n) => n + 1) };
}
function ProfileState({ state }) {
  return state.status === "error" ? (
    <div className="profile-error" role="status">
      <p>Profile data is unavailable right now.</p>
      <button className="text-button" onClick={state.retry}>
        <RefreshCw size={14} />
        Try again
      </button>
    </div>
  ) : state.status === "loading" ? (
    <p className="profile-loading" role="status">
      Loading profile…
    </p>
  ) : null;
}
export function ProfileMetrics() {
  const { theme } = useTheme();
  const github = useProfile("https://api.github.com/users/yashrahadve05");
  const leetcode = useProfile(
    "https://alfa-leetcode-api.onrender.com/yashkumar05/solved",
  );
  const [calendarKey, setCalendarKey] = useState(0);
  const solved = leetcode.data?.solvedProblem;
  const validSolved = leetcode.status === "success" && Number.isFinite(solved);
  return (
    <section
      id="metrics"
      className="section wrap metrics-section"
      aria-labelledby="metrics-title"
    >
      <SectionHeading
        eyebrow="Developer metrics"
        title="Code & Profile Statistics."
        id="metrics-title"
      >
        <span className="data-badge">Public profile data</span>
      </SectionHeading>
      <div className="metrics-grid">
        <article className="panel metric-card">
          <div className="profile-header">
            <div className="profile-icon">
              <Github size={23} />
            </div>
            <a
              className="profile-identity"
              href={portfolioData.personalInfo.socials.github}
              target="_blank"
              rel="noreferrer"
            >
              <h3>GitHub</h3>
              <span>@yashrahadve05</span>
            </a>
            <span className="profile-status">
              {github.status === "success"
                ? "Updated"
                : github.status === "loading"
                  ? "Loading"
                  : "Unavailable"}
            </span>
          </div>
          <ProfileState state={github} />
          <div className="metric-numbers">
            <div>
              <p>Repositories</p>
              <strong>
                {github.status === "success" ? github.data.public_repos : "—"}
              </strong>
            </div>
            <div>
              <p>Followers</p>
              <strong>
                {github.status === "success" ? github.data.followers : "—"}
              </strong>
            </div>
          </div>
          <div className="calendar-heading">
            <p className="eyebrow">Contribution activity</p>
            <button
              className="icon-button"
              aria-label="Reload GitHub contributions"
              onClick={() => setCalendarKey((n) => n + 1)}
            >
              <RefreshCw size={14} />
            </button>
          </div>
          <div className="contribution-calendar">
            <GitHubCalendar
              key={calendarKey}
              username="yashrahadve05"
              colorScheme={theme}
              blockSize={9}
              blockMargin={3}
              fontSize={10}
              errorMessage="Contribution data is unavailable. Retry or view the profile on GitHub."
            />
          </div>
        </article>
        <article className="panel metric-card">
          <div className="profile-header">
            <div className="profile-icon amber">
              <Code2 size={23} />
            </div>
            <a
              className="profile-identity"
              href={portfolioData.personalInfo.socials.leetcode}
              target="_blank"
              rel="noreferrer"
            >
              <h3>LeetCode</h3>
              <span>@yashkumar05</span>
            </a>
            <span className="profile-status">
              {validSolved
                ? "Updated"
                : leetcode.status === "loading"
                  ? "Loading"
                  : "Unavailable"}
            </span>
          </div>
          <ProfileState state={leetcode} />
          {leetcode.status === "success" && !validSolved && (
            <p className="profile-error">Solved counts are unavailable.</p>
          )}
          <div className="solved-overview">
            <div className="solved-ring">
              <strong>{validSolved ? solved : "—"}</strong>
              <small>Solved</small>
            </div>
            <p>
              Practice across difficulty tiers.
              <br />
              <span>Public problem-solving profile</span>
            </p>
          </div>
          <div className="difficulty-list">
            {[
              ["Easy", "easySolved", "teal"],
              ["Medium", "mediumSolved", "amber"],
              ["Hard", "hardSolved", "rose"],
            ].map(([label, key, color]) => (
              <div className={`difficulty ${color}`} key={key}>
                <div>
                  <strong>{label}</strong>
                  <span>
                    {validSolved && Number.isFinite(leetcode.data[key])
                      ? leetcode.data[key]
                      : "—"}{" "}
                    solved
                  </span>
                </div>
                <div className="difficulty-track">
                  <span
                    style={{
                      width:
                        validSolved && solved > 0
                          ? `${(100 * (leetcode.data[key] || 0)) / solved}%`
                          : "0%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="metric-numbers leetcode-summary">
            <div>
              <strong>{validSolved ? solved : "—"}</strong>
              <p>Total solved</p>
            </div>
            <a
              href={portfolioData.personalInfo.socials.leetcode}
              target="_blank"
              rel="noreferrer"
            >
              View profile ↗
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
