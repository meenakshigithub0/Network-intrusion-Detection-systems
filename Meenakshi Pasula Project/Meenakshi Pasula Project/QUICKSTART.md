# Quick Start Guide

## NIDS Website - Get Started in 3 Steps

### Step 1️⃣: Install Dependencies (One-time setup)

Open PowerShell and run:

```powershell
cd "d:\1) Project file of Freinds\SEM VI\n meenakshi"
pip install -r requirements.txt
```

**Packages installed:**
- Flask (Web server)
- Flask-CORS (Cross-origin support)

### Step 2️⃣: Start the Server

```powershell
cd "d:\1) Project file of Freinds\SEM VI\n meenakshi"
python app.py
```

You'll see:
```
============================================================
Network Intrusion Detection System (NIDS)
Educational Simulation
============================================================
Starting server at http://localhost:5000
============================================================
```

### Step 3️⃣: Open Dashboard

1. Open your browser
2. Go to: **http://localhost:5000**
3. You'll see the NIDS dashboard with live data!

---

## 🎯 What to Explore

After opening the dashboard:

1. **Dashboard Tab** 📊
   - See real-time statistics
   - Watch threat detection in action
   - Monitor packet streams

2. **Threats Tab** 🚨
   - View all detected threats
   - Filter by severity
   - Check detection confidence

3. **Packets Tab** 📡
   - See network packet details
   - Normal vs malicious breakdown
   - Protocol information

4. **How It Works Tab** 📚
   - Learn NIDS concepts
   - Understand detection methods
   - Study common attacks
   - See the detection workflow

5. **Statistics Tab** 📈
   - Real-time threat intelligence
   - Attack type breakdown
   - Detection efficiency metrics

---

## 🛑 Stop the Server

Press **Ctrl + C** in PowerShell terminal

---

## ❓ Frequently Asked Questions

**Q: What is this system?**
A: It's an educational NIDS simulation that demonstrates how real intrusion detection systems work.

**Q: Is this real network monitoring?**
A: No, it's a simulation with realistic data for learning purposes. Real NIDS tools are Snort, Suricata, Zeek, etc.

**Q: Can I customize it?**
A: Yes! You can edit:
- Attack types and probabilities in `app.py`
- Colors and styling in `static/style.css`
- Dashboard layout in `templates/index.html`

**Q: How often does data update?**
A: Dashboard updates every 1.5 seconds with new packets and threats

**Q: What if port 5000 is in use?**
A: Edit the last line in `app.py`:
```python
app.run(debug=True, host='localhost', port=5001)  # Change 5000 to 5001
```

---

## 📁 Project Files

```
Your Project Directory/
├── app.py                    ← Backend (Python/Flask)
├── requirements.txt          ← Dependencies
├── README.md                 ← Full documentation
├── QUICKSTART.md            ← This file
├── templates/
│   └── index.html          ← Dashboard interface
└── static/
    ├── style.css           ← Styling
    └── script.js           ← Interactive features
```

---

## 🎓 Learning Path

1. Start with **Dashboard tab** to see the system in action
2. Go to **How It Works tab** to understand concepts
3. Switch to **Threats tab** to analyze detected attacks
4. Check **Statistics tab** for detailed metrics
5. Read README.md for comprehensive documentation

---

## 💡 Key Concepts

**NIDS Workflow:**
```
Packet Capture → Processing → Analysis → Detection → Alerting → Logging
```

**Detection Methods:**
- Signature Detection (known attacks)
- Anomaly Detection (unusual behavior)
- Protocol Analysis (violations)
- Behavioral Analysis (user patterns)
- Heuristic Detection (rule-based)

**Attack Types Detected:**
- DDoS (Denial of Service)
- Port Scanning
- Brute Force Attacks
- SQL Injection
- Malware
- Phishing
- Man-in-the-Middle
- Zero-Day Exploits

---

## ✅ Checklist

- [ ] Python 3.8+ installed
- [ ] Dependencies installed (pip install -r requirements.txt)
- [ ] Flask server running (python app.py)
- [ ] Dashboard open (http://localhost:5000)
- [ ] Data updating (watch the stats change)
- [ ] Explored all tabs on the dashboard

---

## 🎉 You're All Set!

Your NIDS educational platform is ready to use. Start by exploring the dashboard and learning how intrusion detection systems work!

**Questions?** Check README.md for detailed information.

---

*Last Updated: February 2026*
