# 🛡️ Phishing URL Detector

A **web-based tool** to analyze URLs for potential phishing threats using **advanced heuristic detection**.  
This tool checks URL patterns, domain structures, and security parameters without visiting the actual website, making it safe for analysis.

---

## 📌 Features
- **Real-time URL Analysis** – Detect suspicious links instantly.
- **Risk Score System** – Rates URLs from `0 (Safe)` to `100 (High Risk)`.
- **Heuristic Checks** – HTTPS, domain anomalies, suspicious keywords, and more.
- **Detailed Technical Report** – View the breakdown of each security check.
- **Safe Analysis** – No real connection to the website being analyzed.
- **Clean & Responsive UI** – Easy to use on any device.

---

## ⚙️ Technical Analysis Parameters
The tool evaluates:
- **HTTPS Encryption**
- **Multiple Subdomains**
- **IP Address in URL**
- **URL Shortener Detection**
- **Suspicious Keywords**
- **Suspicious TLD**
- **URL Length**
- **Homograph Attack**

---

## 📊 Risk Score Levels
| Score Range | Status       | Meaning                                           |
|-------------|-------------|---------------------------------------------------|
| 0–19        | ✅ Safe      | No significant phishing indicators.               |
| 20–49       | ⚠️ Suspicious | Some suspicious patterns found – check carefully. |
| 50+         | ❌ Phishing  | High probability of phishing – avoid the URL.     |

---

## 🛠️ Tech Stack
- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js with Express.js *(optional if API used)*
- **Styling:** TailwindCSS / Custom CSS
- **Detection:** Custom heuristic-based URL analysis

---

## 🚀 Installation & Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/DsignwithSiva/phishing-url-detector.git
   cd phishing-url-detector
