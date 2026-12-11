import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [latestScan, setLatestScan] = useState(null);
  const [totalScans, setTotalScans] = useState(0);
  const [threats, setThreats] = useState(0);
  const [safeSites, setSafeSites] = useState(0);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/history`)
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) return;

        const formatted = data.map((item) => ({
          url: item.url,
          status: item.status,
          risk: item.risk_score,
          time: new Date(item.scanned_at).toLocaleString(),
        }));

        setHistory(formatted);
        setTotalScans(data.length);
        setThreats(data.filter((x) => x.status === "Phishing").length);
        setSafeSites(data.filter((x) => x.status !== "Phishing").length);
      })
      .catch((err) => console.log("History error:", err));
  }, []);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/latest`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.id) {
          setLatestScan(data);
          setResult(data);
        }
      })
      .catch((err) => console.log("Latest error:", err));
  }, []);

  const scanURL = async () => {
    if (!url.trim()) {
      alert("Enter a website URL");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/scan`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: url.trim() }),
        }
      );

      if (!response.ok) {
        throw new Error("Scan failed: " + response.status);
      }

      const data = await response.json();

      setResult(data);
      setLatestScan(data);
      setTotalScans((n) => n + 1);

      if (data.status === "Phishing") {
        setThreats((n) => n + 1);
      } else {
        setSafeSites((n) => n + 1);
      }

      const newItem = {
        url: data.url,
        status: data.status,
        risk: data.risk_score,
        time: new Date().toLocaleString(),
      };

      setHistory((old) => [newItem, ...old]);

    } catch (error) {
      console.error("Scan error:", error);
      alert("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const risk = Math.min(
    100,
    Math.max(0, Number(result?.risk_score) || 0)
  );

  const recentScans = history.slice(0, 7);

  return (
    <div className="dashboard premium-dashboard">

      {/* Animated background */}
      <div className="cyber-background">
        <div className="cyber-orb orb-one"></div>
        <div className="cyber-orb orb-two"></div>
        <div className="cyber-grid"></div>
        <div className="cyber-particles"></div>
      </div>

      {/* SIDEBAR */}
      <aside className="sidebar premium-sidebar">

        <div className="brand">
          <div className="brand-icon">⬡</div>
          <div>
            <h2>PHISH<span>GUARD</span></h2>
            <small>AI SECURITY SYSTEM</small>
          </div>
        </div>

        <p className="menu-title">WORKSPACE</p>

        <nav className="side-navigation">
          <div className="nav-item active">
            <span>◈</span> Dashboard
          </div>
          <div className="nav-item">
            <span>⌕</span> URL Scanner
          </div>
          <div className="nav-item">
            <span>◉</span> Threat Intelligence
          </div>
          <div className="nav-item">
            <span>▤</span> Scan History
          </div>
        </nav>

        <p className="menu-title second-menu">SYSTEM</p>

        <div className="nav-item">
          <span>⚙</span> Settings
        </div>

        <div className="sidebar-security">
          <div className="security-icon">✦</div>
          <h4>AI PROTECTION</h4>
          <p>Your security engine is active.</p>
          <div className="protection-status">
            <span></span> SYSTEM ONLINE
          </div>
        </div>

        <div className="sidebar-footer">
          PHISHGUARD AI · V1.0
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main premium-main">

        <header className="topbar">
          <div>
            <p className="top-label">CYBER SECURITY / OVERVIEW</p>
            <h1>Security Command Center</h1>
            <p className="top-description">
              Intelligent threat monitoring and phishing detection.
            </p>
          </div>

          <div className="topbar-right">
            <div className="system-status">
              <span className="status-dot"></span>
              ALL SYSTEMS OPERATIONAL
            </div>
            <div className="profile-avatar">AI</div>
          </div>
        </header>

        {/* HERO */}
        <section className="welcome premium-hero">

          <div className="hero-content">
            <div className="hero-tag">
              <span></span> ADVANCED CYBER DEFENSE
            </div>

            <h2>
              Defend Your Digital
              <br />
              <span>World With AI.</span>
            </h2>

            <p>
              Detect malicious websites before they become
              your next cyber threat.
            </p>

            <div className="hero-features">
              <span>✦ AI ANALYSIS</span>
              <span>◈ URL INTELLIGENCE</span>
              <span>● REAL-TIME SCANNING</span>
            </div>
          </div>

          <div className="hologram-area">
            <div className="holo-ring ring-one"></div>
            <div className="holo-ring ring-two"></div>
            <div className="holo-ring ring-three"></div>

            <div className="holo-shield">
              <div className="shield-inner">⬡</div>
              <div className="shield-check">✓</div>
            </div>

            <div className="holo-label">
              <span></span> AI DEFENSE ACTIVE
            </div>
          </div>

        </section>

        {/* STATISTICS */}
        <section className="stats premium-stats">

          <article className="stat-card">
            <div className="stat-top">
              <span>TOTAL SCANS</span>
              <div className="stat-icon blue">⌕</div>
            </div>
            <h2>{totalScans}</h2>
            <small>Stored scan records</small>
            <div className="stat-line blue-line"></div>
          </article>

          <article className="stat-card">
            <div className="stat-top">
              <span>THREATS DETECTED</span>
              <div className="stat-icon red">⚠</div>
            </div>
            <h2>{threats}</h2>
            <small>Phishing detections</small>
            <div className="stat-line red-line"></div>
          </article>

          <article className="stat-card">
            <div className="stat-top">
              <span>SAFE WEBSITES</span>
              <div className="stat-icon green">✓</div>
            </div>
            <h2>{safeSites}</h2>
            <small>Non-phishing results</small>
            <div className="stat-line green-line"></div>
          </article>

          <article className="stat-card">
            <div className="stat-top">
              <span>AI ENGINE</span>
              <div className="stat-icon purple">✦</div>
            </div>
            <h2 className="green">ACTIVE</h2>
            <small>Scanner service status</small>
            <div className="stat-line purple-line"></div>
          </article>

        </section>

        {/* SCANNER */}
        <section className="scanner premium-scanner">

          <div className="section-heading">
            <div>
              <p className="eyebrow">INTELLIGENT URL ANALYZER</p>
              <h2>Advanced Security Scanner</h2>
              <p>Analyze a website and identify potential phishing threats.</p>
            </div>

            <div className="scanner-badge">
              <span></span> AI ENGINE READY
            </div>
          </div>

          <div className={`scanner-visual ${loading ? "scanning-active" : ""}`}>
            <div className="scanner-circle">
              <div className="scanner-core">⌕</div>
              <div className="scanner-wave"></div>
            </div>
            <div className="scanner-visual-text">
              <h3>{loading ? "ANALYZING WEBSITE..." : "READY TO ANALYZE"}</h3>
              <p>
                {loading
                  ? "AI engine is processing the URL"
                  : "Enter a URL to start intelligent threat detection"}
              </p>
            </div>
          </div>

          <div className="url-input premium-url-input">
            <span>↗</span>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && scanURL()}
              placeholder="https://example.com"
            />
            <button onClick={scanURL} disabled={loading}>
              {loading ? "SCANNING..." : "✦  SCAN WEBSITE"}
            </button>
          </div>

          <div className="scanner-hints">
            <span>◈ Secure URL analysis</span>
            <span>◈ AI-powered detection</span>
            <span>◈ Risk assessment</span>
          </div>

          {result && (
            <div className={`result premium-result ${
              result.status === "Phishing" ? "danger" : "safe"
            }`}>

              <div className="result-heading">
                <div>
                  <p className="eyebrow">ANALYSIS COMPLETED</p>
                  <h3>Security Assessment</h3>
                </div>
                <span className="result-status">
                  {result.status === "Phishing"
                    ? "⚠ THREAT DETECTED"
                    : "✓ NO PHISHING DETECTED"}
                </span>
              </div>

              <div className="result-layout">

                <div
                  className="risk-meter premium-risk-meter"
                  style={{ "--risk": `${risk * 3.6}deg` }}
                >
                  <div className="risk-value">
                    <h2>{risk}</h2>
                    <small>RISK / 100</small>
                  </div>
                </div>

                <div className="result-details">
                  <h2>{result.status}</h2>
                  <p className="result-url">{result.url}</p>
                  <button
  className="download-report-btn"
  onClick={() => {
    window.open(
      `${import.meta.env.VITE_API_URL}/api/report/${result.id}`,
      "_blank"
    );
  }}
>
  📄 Download PDF Report
</button>
                  <p>Risk score: {risk}/100</p>
                  <div className="risk-analysis">
  <div className="risk-analysis-heading">
    <h4>RISK INDICATORS</h4>
    <span>{(result.reasons || []).length} CHECKS</span>
  </div>

  {(result.reasons || []).length > 0 ? (
    <ul className="risk-reasons">
      {(result.reasons || []).map((reason, index) => (
        <li key={index} className="risk-reason">
          <span className="reason-dot"></span>
          {reason}
        </li>
      ))}
    </ul>
  ) : (
    <p className="no-risk-reasons">
      No additional indicators available.
    </p>
  )}
</div>
                </div>

              </div>
            </div>
          )}
        </section>

        {/* ANALYTICS */}
        <section className="analytics-grid">

          <article className="panel analytics-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">SECURITY INSIGHTS</p>
                <h3>Threat Analytics</h3>
              </div>
              <span className="live-label">● RECENT SCANS</span>
            </div>

            <div className="analytics-numbers">
              <div>
                <h2>{threats}</h2>
                <small>Threats</small>
              </div>
              <div>
                <h2>{safeSites}</h2>
                <small>Safe sites</small>
              </div>
            </div>

            <div className="analytics-bars">
              {recentScans.length === 0 ? (
                <p className="empty-message">Scan a website to generate analytics.</p>
              ) : (
                recentScans.slice().reverse().map((item, index) => (
                  <div className="bar-column" key={index}>
                    <div className="bar-track">
                      <div
                        className={`bar-fill ${
                          item.status === "Phishing" ? "bar-danger" : "bar-safe"
                        }`}
                        style={{
                          height: `${Math.max(5, Math.min(100, Number(item.risk) || 0))}%`
                        }}
                      ></div>
                    </div>
                    <small>{index + 1}</small>
                  </div>
                ))
              )}
            </div>
            <p className="chart-caption">
              Risk scores from the latest 7 stored scans
            </p>
          </article>

          <article className="panel intelligence-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">AI MONITORING</p>
                <h3>Threat Intelligence</h3>
              </div>
              <span className="intelligence-icon">✦</span>
            </div>

            <div className="intelligence-center">
              <div className="threat-circle premium-threat-circle">
                <span>AI</span>
              </div>
            </div>

            <h3 className="intelligence-ready">Detection Engine Ready</h3>
            <p className="intelligence-description">
              Phishing analysis service is connected to your backend.
            </p>
            <div className="engine-status">
              <span></span> PROTECTION ACTIVE
            </div>
          </article>

        </section>

        {/* HISTORY */}
        <section className="panel history-panel">

          <div className="panel-heading">
            <div>
              <p className="eyebrow">ACTIVITY MONITOR</p>
              <h3>Recent Scan History</h3>
            </div>
            <span className="history-count">
              {history.length} RECORDS
            </span>
          </div>

          {history.length === 0 ? (
            <div className="empty-history">
              <div>◈</div>
              <h3>No scan activity yet</h3>
              <p>Your website security scans will appear here.</p>
            </div>
          ) : (
            <div className="history-table">
              <div className="history-table-header">
                <span>WEBSITE</span>
                <span>STATUS</span>
                <span>RISK SCORE</span>
                <span>SCAN TIME</span>
              </div>

              {history.slice(0, 8).map((item, index) => (
                <div className="history-row" key={index}>
                  <div className="history-website">
                    <span className="website-icon">↗</span>
                    <span>{item.url}</span>
                  </div>

                  <div>
                    <span className={`history-status ${
                      item.status === "Phishing" ? "status-danger" : "status-safe"
                    }`}>
                      {item.status}
                    </span>
                  </div>

                  <div className="history-risk">
                    {item.risk}/100
                  </div>

                  <div className="history-time">{item.time}</div>
                </div>
              ))}
            </div>
          )}

        </section>

        <footer className="premium-footer">
          <span>PHISHGUARD AI</span>
          <span>INTELLIGENT CYBER DEFENSE SYSTEM · 2026</span>
        </footer>

      </main>
    </div>
  );
}

export default App;