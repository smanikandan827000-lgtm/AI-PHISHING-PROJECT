from urllib.parse import urlparse
import re


def analyze_url(url: str):
    reasons = []
    parsed = urlparse(url if "://" in url else "https://" + url)

    hostname = parsed.netloc.lower()
    path = parsed.path.lower()

    if not hostname:
        return {
            "risk_score": 100,
            "status": "Invalid URL",
            "reasons": ["Invalid website URL"]
        }

    if re.match(r"^\d+\.\d+\.\d+\.\d+$", hostname):
        reasons.append("Website uses an IP address")

    if len(url) > 75:
        reasons.append("Unusually long URL")

    if "@" in url:
        reasons.append("URL contains @ symbol")

    suspicious_words = [
        "login", "verify", "account", "password",
        "bank", "secure", "update", "free"
    ]

    for word in suspicious_words:
        if word in hostname or word in path:
            reasons.append(f"Suspicious keyword detected: {word}")

    if hostname.count("-") >= 3:
        reasons.append("Domain contains many hyphens")

    risk_score = min(len(reasons) * 20, 100)

    return {
        "risk_score": risk_score,
        "status": "Phishing" if risk_score >= 40 else "Low Risk",
        "reasons": reasons if reasons else ["No obvious suspicious URL patterns found"]
    }