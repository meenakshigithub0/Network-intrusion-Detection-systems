# Network Intrusion Detection System (NIDS)
## Real-time Educational Simulation & Dashboard

A comprehensive web-based Network Intrusion Detection System that demonstrates how NIDS works in real-time. This is an educational project designed to help students and professionals understand the concepts and mechanisms of network intrusion detection.

![Python](https://img.shields.io/badge/Python-3.8%2B-blue)
![Flask](https://img.shields.io/badge/Flask-2.3%2B-green)
![License](https://img.shields.io/badge/License-Educational-orange)

---

## 📋 Table of Contents
- [Features](#features)
- [System Architecture](#system-architecture)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [How NIDS Works](#how-nids-works)
- [Features Explained](#features-explained)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [Educational Content](#educational-content)

---

## 🎯 Features

### Dashboard
- **Real-time Packet Monitoring**: Live stream of network packets
- **Threat Detection**: Real-time detection and display of suspicious activities
- **Statistical Analysis**: Comprehensive threat statistics and metrics
- **Severity Classification**: Color-coded threat severity levels (Critical, High, Medium, Low)
- **Detection Confidence**: Confidence scores for each detection

### Threat Analysis
- **Detailed Threat Table**: Complete information about detected threats
- **Attack Type Classification**: 8+ types of attacks (DDoS, Port Scan, Brute Force, SQL Injection, Malware, Phishing, MITM, Zero-Day)
- **Detection Methods**: Display which detection method identified each threat
- **Threat Filtering**: Filter threats by severity level

### Network Packet Analysis
- **Packet Capture Simulation**: Realistic packet generation and analysis
- **Traffic Statistics**: Normal vs. Malicious traffic breakdown
- **Protocol Analysis**: TCP, UDP, ICMP protocols
- **Port Monitoring**: Port-based attack detection

### Educational Resources
- **How NIDS Works**: Comprehensive guide to IDS/NIDS concepts
- **Detection Methods**: Detailed explanation of:
  - Signature Detection
  - Anomaly Detection
  - Protocol Analysis
  - Behavioral Analysis
  - Heuristic Detection
- **Attack Patterns**: Explanation of common attack types and detection methods
- **System Components**: Overview of NIDS architecture

### Intelligence & Reporting
- **Threat Intelligence**: Breakdown of attack types and distribution
- **Detection Efficiency**: Statistics on detection methods used
- **Severity Analysis**: Distribution of threat severity levels
- **Real-time Statistics**: Live updating metrics

---

## 🏗️ System Architecture

### Backend Architecture
```
┌─────────────────────────────────────────────────────┐
│         Flask Web Server (app.py)                   │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌──────────────────────────────────────────────┐  │
│  │  Packet Generator (Simulation)               │  │
│  │  - Generates realistic network packets       │  │
│  │  - Simulates attacks (15% malicious rate)   │  │
│  ├──────────────────────────────────────────────┤  │
│  │  Detection Engine                            │  │
│  │  - Signature matching                        │  │
│  │  - Anomaly detection                         │  │
│  │  - Threat classification                     │  │
│  ├──────────────────────────────────────────────┤  │
│  │  Data Storage                                │  │
│  │  - In-memory packet storage                  │  │
│  │  - Threat logging                            │  │
│  │  - Statistics tracking                       │  │
│  ├──────────────────────────────────────────────┤  │
│  │  API Endpoints                               │  │
│  │  - /api/dashboard (real-time data)          │  │
│  │  - /api/packets (network packets)           │  │
│  │  - /api/threats (detected threats)          │  │
│  │  - /api/stats (statistics)                  │  │
│  │  - /api/attack-types (threat info)          │  │
│  │  - /api/detection-methods (methods info)    │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

### Frontend Architecture
```
┌──────────────────────────────────────────────────┐
│        NIDS Web Dashboard                         │
├──────────────────────────────────────────────────┤
│                                                  │
│  ┌────────────────────────────────────────────┐ │
│  │  Navigation Tabs                           │ │
│  │  Dashboard | Threats | Packets | How It   │ │
│  │            Works | Statistics              │ │
│  └────────────────────────────────────────────┘ │
│                                                  │
│  ┌────────────────────────────────────────────┐ │
│  │  Dashboard Tab                             │ │
│  │  ├─ Statistics Cards                       │ │
│  │  ├─ Severity Distribution Chart            │ │
│  │  ├─ Live Packet Stream                     │ │
│  │  └─ Recent Threats List                    │ │
│  ├────────────────────────────────────────────┤ │
│  │  Threats Tab                               │ │
│  │  └─ Detailed Threat Analysis Table         │ │
│  ├────────────────────────────────────────────┤ │
│  │  Packets Tab                               │ │
│  │  └─ Network Packet Analysis Table          │ │
│  ├────────────────────────────────────────────┤ │
│  │  Education Tab                             │ │
│  │  ├─ NIDS Overview                          │ │
│  │  ├─ System Components                      │ │
│  │  ├─ Detection Methods                      │ │
│  │  ├─ Workflow Steps                         │ │
│  │  ├─ Attack Types Guide                     │ │
│  │  └─ Advantages & Limitations               │ │
│  ├────────────────────────────────────────────┤ │
│  │  Statistics Tab                            │ │
│  │  ├─ Analysis Overview                      │ │
│  │  ├─ Threat Breakdown                       │ │
│  │  ├─ Detection Efficiency                   │ │
│  │  └─ Severity Distribution                  │ │
│  └────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────┘
```

---

## 💻 Installation

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- Modern web browser (Chrome, Firefox, Edge, Safari)

### Step 1: Install Python Dependencies

```bash
# Navigate to the project directory
cd "d:\1) Project file of Freinds\SEM VI\n meenakshi"

# Install required packages
pip install -r requirements.txt
```

### Step 2: Verify Installation

```bash
# Check Flask installation
python -c "import flask; print(f'Flask {flask.__version__} installed')"

# Check Flask-CORS installation
python -c "import flask_cors; print('Flask-CORS installed')"
```

---

## 🚀 Running the Application

### Start the Server

```bash
# Navigate to project directory
cd "d:\1) Project file of Freinds\SEM VI\n meenakshi"

# Run the Flask application
python app.py
```

You should see output like:
```
============================================================
Network Intrusion Detection System (NIDS)
Educational Simulation
============================================================
Starting server at http://localhost:5000
============================================================
```

### Access the Dashboard

1. Open your web browser
2. Go to: **http://localhost:5000**
3. You should see the NIDS Dashboard with real-time data

### Stop the Server

Press `Ctrl + C` in the terminal where the Flask server is running.

---

## 📚 How NIDS Works

### What is NIDS?

A **Network Intrusion Detection System** is a security tool that monitors network traffic to detect and identify suspicious patterns and unauthorized access attempts. It works in real-time and provides immediate alerts when threats are detected.

### Key Concepts

#### 1. **Passive Monitoring**
- NIDS monitors network traffic without interfering with data flow
- Sits between network segments or on a network tap
- Analyzes copies of actual packets

#### 2. **Packet Analysis**
- Examines packet headers (source IP, destination IP, ports, protocols)
- Analyzes packet payload for malicious content
- Reassembles fragmented packets for deep inspection

#### 3. **Threat Detection**
- Compares traffic against known attack signatures
- Detects anomalous behavior that deviates from normal patterns
- Uses protocol analysis to identify protocol violations

#### 4. **Real-time Alerting**
- Generates immediate alerts for detected threats
- Logs all suspicious activities
- Provides detailed threat information

### Detection Workflow

```
1. Packet Capture
   └─> Network interface captures incoming/outgoing packets

2. Preprocessing
   └─> Packets normalized, reassembled, and decoded

3. Analysis
   ├─> Signature matching (known attack patterns)
   ├─> Anomaly detection (unusual behavior)
   └─> Protocol analysis (protocol violations)

4. Decision Making
   └─> Determine if traffic is normal or malicious

5. Alerting & Logging
   └─> Generate alerts, log events, update statistics
```

---

## 🎓 Features Explained

### Dashboard Tab

**Statistics Cards:**
- **Total Packets**: Total network packets analyzed
- **Threats Detected**: Number of malicious packets identified
- **Threat Rate**: Percentage of malicious traffic
- **Normal Traffic**: Count of legitimate packets

**Severity Distribution Chart:**
- Visual representation of threat severity levels
- Color-coded: Critical (Red), High (Orange), Medium (Yellow), Low (Green)

**Live Packet Stream:**
- Real-time display of network packets
- Shows source/destination IPs, protocol, ports
- Highlights malicious packets with warning icon

**Recent Threats:**
- Latest detected threats with details
- Shows threat type, severity, detection method, confidence

### Threats Tab

**Detailed Threat Analysis Table:**
- Time of detection
- Threat type (DDoS, Brute Force, etc.)
- Severity level
- Source and destination IPs
- Port information
- Detection method used
- Confidence percentage

**Filtering:**
- Filter threats by severity (Critical, High, Medium, Low)
- Quick view of specific threat categories

### Packets Tab

**Network Packet Analysis:**
- Shows captured network packets
- Source and destination IP addresses
- Protocol information (TCP, UDP, ICMP)
- Port numbers
- Packet size
- Normal vs. Malicious classification

### How It Works Tab

**Educational Content:**
1. **NIDS Overview** - Introduction and key characteristics
2. **System Components** - Detailed explanation of each component
3. **Detection Methods** - 5 different detection approaches
4. **Workflow Steps** - 7-step process of threat detection
5. **Attack Types** - Explanation of 8+ common attacks
6. **Advantages & Limitations** - Pros and cons of NIDS

### Statistics Tab

**Real-time Intelligence:**
- Total packets analyzed
- Total threats identified
- Detection rate percentage
- Breakdown by attack type
- Detection method efficiency
- Severity level distribution

---

## 📁 Project Structure

```
d:\1) Project file of Freinds\SEM VI\n meenakshi\
├── app.py                      # Main Flask application
├── requirements.txt            # Python dependencies
├── README.md                   # This file
├── templates/
│   └── index.html             # Main dashboard HTML
└── static/
    ├── style.css              # Dashboard styling
    └── script.js              # Frontend logic and API calls
```

### File Descriptions

**app.py** (Backend)
- Flask web server
- Packet generation and simulation
- Detection engine
- API endpoints for data retrieval
- Real-time statistics tracking

**templates/index.html** (Frontend)
- Responsive web interface
- Tab-based navigation
- Real-time data display
- Educational content layout

**static/style.css** (Styling)
- Modern, gradient-based design
- Responsive grid layouts
- Color-coded threat levels
- Smooth animations and transitions

**static/script.js** (Interactivity)
- Tab navigation logic
- API data fetching
- Real-time dashboard updates
- Data filtering and display

---

## 🛠️ Technologies Used

### Backend
- **Flask 2.3.3**: Python web framework
- **Flask-CORS 4.0.0**: Cross-Origin Resource Sharing support
- **Python 3.8+**: Programming language
- **Threading**: For parallel packet generation

### Frontend
- **HTML5**: Page structure
- **CSS3**: Modern styling with gradients and animations
- **JavaScript (ES6+)**: Interactive features and API calls
- **Font Awesome 6.0**: Icon library
- **Chart.js 3.9.1**: Data visualization (optional enhancement)

### Architecture
- **Client-Server Model**: Separation of concerns
- **RESTful API**: Standard HTTP endpoints
- **Real-time Updates**: JavaScript polling every 1.5 seconds
- **Responsive Design**: Works on desktop, tablet, and mobile

---

## 📊 API Endpoints

All endpoints return JSON data.

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Main dashboard page |
| `/api/dashboard` | GET | Real-time dashboard data (packets, threats, stats) |
| `/api/packets` | GET | Last 20 network packets |
| `/api/threats` | GET | Last 10 detected threats |
| `/api/stats` | GET | Current statistics |
| `/api/attack-types` | GET | Information about attack types |
| `/api/detection-methods` | GET | Description of detection methods |
| `/api/ids-how-it-works` | GET | Educational content about NIDS |
| `/api/threat-intelligence` | GET | Threat analysis and statistics |

---

## 🔒 Security Note

This is an **educational simulation**. It demonstrates NIDS concepts but:
- Does NOT actually capture real network packets
- Uses simulated data for demonstration purposes
- Should NOT be used as a real security monitoring tool
- Is designed for learning purposes only

For real network security, use production-grade NIDS solutions like:
- Suricata
- Zeek (formerly Bro)
- Snort
- Cisco IDS/IPS

---

## 📖 Educational Value

This project helps students understand:
- Network security concepts
- How intrusion detection systems work
- Packet structure and analysis
- Attack types and detection methods
- Real-time monitoring and alerting
- Dashboard design and data visualization

---

## 🎨 Dashboard Screenshots

The dashboard includes:
- Professional color scheme with gradients
- Real-time updating statistics
- Interactive tabs for different views
- Responsive design for all screen sizes
- Progress bars and visual indicators
- Detailed tables and lists

---

## 📝 Customization

### Add More Attack Types
Edit the `ATTACK_TYPES` dictionary in `app.py`:

```python
ATTACK_TYPES = {
    'MyAttack': {
        'description': 'Attack description',
        'severity': 'critical',
        'detection': 'Detection method'
    }
}
```

### Adjust Threat Probability
In `app.py`, change this line:
```python
is_threat = random.random() < 0.15  # Change 0.15 to your desired probability
```

### Customize Styling
Edit `static/style.css` to change colors, fonts, and layouts.

---

## 🐛 Troubleshooting

**Port 5000 already in use:**
```bash
# Use a different port
python -c "from app import app; app.run(host='localhost', port=5001)"
```

**CORS errors in browser:**
- Flask-CORS is already configured
- If issues persist, check browser console for details

**Dashboard not updating:**
- Check browser console for JavaScript errors
- Ensure Flask server is running
- Try refreshing the page

**Slow performance:**
- Reduce update frequency in `script.js`
- Close other browser tabs
- Check system resources

---

## 📞 Support

For questions about:
- **NIDS concepts**: Refer to the "How It Works" tab in the dashboard
- **Installation issues**: Check Python version and pip dependencies
- **Customization**: Review the code comments in app.py
- **Education**: The dashboard includes comprehensive educational content

---

## 📄 License

Educational project - Free to use for learning purposes

---

## 👨‍💻 Author

Developed as an educational tool for understanding Network Intrusion Detection Systems

---

## 🎓 Learning Resources

Inside the application, you'll find:
- **NIDS Overview**: Introduction to intrusion detection
- **Detection Methods**: Signature, Anomaly, Protocol, Behavioral, Heuristic
- **Attack Database**: 8+ common attack types with explanations
- **Workflow Guide**: Step-by-step process of threat detection
- **System Architecture**: Components and their functions
- **Advantages & Limitations**: Real-world considerations

---

**Enjoy learning about Network Intrusion Detection Systems! 🛡️**

For the latest version and updates, check the project directory.

```
Last Updated: February 17, 2026
Version: 1.0
Status: Production Ready
```
