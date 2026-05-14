"""
Network Intrusion Detection System (NIDS) - Educational Simulation
A real-time web-based system to demonstrate network intrusion detection
"""

from flask import Flask, render_template, jsonify, request, Response
from flask_cors import CORS
import random
import time
from datetime import datetime
from threading import Thread
import json
import csv
import io

app = Flask(__name__)
CORS(app)

# Global variables for tracking network data
network_state = {
    'packets': [],
    'threats': [],
    'stats': {
        'total_packets': 0,
        'total_threats': 0,
        'normal_traffic': 0,
        'malicious_traffic': 0,
        'threat_severity': {'critical': 0, 'high': 0, 'medium': 0, 'low': 0}
    }
}

# Attack types and patterns
ATTACK_TYPES = {
    'DDoS': {'description': 'Distributed Denial of Service', 'severity': 'critical', 'detection': 'Unusual volume of traffic from multiple sources'},
    'Port Scan': {'description': 'Network reconnaissance', 'severity': 'high', 'detection': 'Sequential port access attempts'},
    'Brute Force': {'description': 'Unauthorized access attempt', 'severity': 'high', 'detection': 'Multiple failed login attempts'},
    'SQL Injection': {'description': 'Database attack', 'severity': 'critical', 'detection': 'Malicious SQL syntax in payload'},
    'Malware': {'description': 'Malicious software', 'severity': 'critical', 'detection': 'Known malware signatures detected'},
    'Phishing': {'description': 'Social engineering attack', 'severity': 'medium', 'detection': 'Suspicious domain/email pattern'},
    'Man-in-the-Middle': {'description': 'Network eavesdropping', 'severity': 'high', 'detection': 'Unusual ARP or DNS requests'},
    'Zero-Day': {'description': 'Unknown vulnerability exploit', 'severity': 'critical', 'detection': 'Anomalous behavior pattern detection'}
}

IDS_DETECTION_METHODS = [
    'Signature Detection',
    'Anomaly Detection',
    'Protocol Analysis',
    'Behavioral Analysis',
    'Heuristic Detection'
]

def generate_packet():
    """Generate simulated network packet"""
    is_threat = random.random() < 0.15  # 15% chance of malicious packet
    
    source_ip = f"192.168.{random.randint(1,254)}.{random.randint(1,254)}"
    dest_ip = f"10.0.{random.randint(1,254)}.{random.randint(1,254)}"
    
    if is_threat:
        attack_type = random.choice(list(ATTACK_TYPES.keys()))
        attack_info = ATTACK_TYPES[attack_type]
        packet = {
            'timestamp': datetime.now().isoformat(),
            'source_ip': source_ip,
            'dest_ip': dest_ip,
            'port': random.choice([80, 443, 22, 3306, 5432, 3389, 445]),
            'protocol': random.choice(['TCP', 'UDP', 'ICMP']),
            'packet_size': random.randint(500, 5000),
            'is_threat': True,
            'threat_type': attack_type,
            'severity': attack_info['severity'],
            'detection_method': random.choice(IDS_DETECTION_METHODS),
            'confidence': round(random.uniform(0.7, 1.0), 2)
        }
        network_state['threats'].append(packet)
        network_state['stats']['malicious_traffic'] += 1
        network_state['stats']['threat_severity'][attack_info['severity']] += 1
    else:
        packet = {
            'timestamp': datetime.now().isoformat(),
            'source_ip': source_ip,
            'dest_ip': dest_ip,
            'port': random.choice([80, 443, 22, 3306]),
            'protocol': random.choice(['TCP', 'UDP']),
            'packet_size': random.randint(64, 1500),
            'is_threat': False,
            'threat_type': 'Normal',
            'severity': 'low',
            'detection_method': 'Whitelist',
            'confidence': 1.0
        }
        network_state['stats']['normal_traffic'] += 1
    
    network_state['packets'].append(packet)
    network_state['stats']['total_packets'] += 1
    network_state['stats']['total_threats'] = len(network_state['threats'])
    
    # Keep only last 100 packets for performance
    if len(network_state['packets']) > 100:
        network_state['packets'].pop(0)
    if len(network_state['threats']) > 50:
        network_state['threats'].pop(0)

def packet_generator():
    """Continuously generate network packets"""
    while True:
        # Generate 1-3 packets per iteration
        for _ in range(random.randint(1, 3)):
            generate_packet()
        time.sleep(random.uniform(0.5, 1.5))

# Start background packet generation
packet_thread = Thread(target=packet_generator, daemon=True)
packet_thread.start()

@app.route('/')
def index():
    """Serve the main dashboard"""
    return render_template('index.html')

@app.route('/api/packets')
def get_packets():
    """Get current network packets"""
    return jsonify(network_state['packets'][-20:])  # Last 20 packets

@app.route('/api/threats')
def get_threats():
    """Get detected threats"""
    return jsonify(network_state['threats'][-10:])  # Last 10 threats

@app.route('/api/stats')
def get_stats():
    """Get network statistics"""
    return jsonify(network_state['stats'])

@app.route('/api/dashboard')
def get_dashboard():
    """Get complete dashboard data"""
    total = network_state['stats']['total_packets']
    threat_rate = (network_state['stats']['total_threats'] / total * 100) if total > 0 else 0
    
    return jsonify({
        'packets': network_state['packets'][-15:],
        'recent_threats': network_state['threats'][-8:],
        'stats': network_state['stats'],
        'threat_rate': round(threat_rate, 2),
        'last_updated': datetime.now().isoformat()
    })

@app.route('/api/attack-types')
def get_attack_types():
    """Get information about attack types"""
    return jsonify(ATTACK_TYPES)

@app.route('/api/detection-methods')
def get_detection_methods():
    """Get IDS detection methods"""
    return jsonify({
        'methods': [
            {
                'name': 'Signature Detection',
                'description': 'Matches traffic against known attack patterns/signatures',
                'pros': ['Fast', 'Accurate for known threats'],
                'cons': ['Cannot detect new/unknown attacks']
            },
            {
                'name': 'Anomaly Detection',
                'description': 'Identifies deviations from normal network behavior',
                'pros': ['Detects unknown/zero-day attacks', 'Adaptive'],
                'cons': ['Higher false positive rate', 'Requires training']
            },
            {
                'name': 'Protocol Analysis',
                'description': 'Examines protocol structure and content violations',
                'pros': ['Detects protocol-based attacks'],
                'cons': ['Complex implementation']
            },
            {
                'name': 'Behavioral Analysis',
                'description': 'Monitors user and system behavior patterns',
                'pros': ['Catches insider threats', 'Context-aware'],
                'cons': ['Requires baseline establishment']
            },
            {
                'name': 'Heuristic Detection',
                'description': 'Uses rules and patterns to identify suspicious behavior',
                'pros': ['Good for variants of known attacks'],
                'cons': ['Requires expert knowledge to create rules']
            }
        ]
    })

@app.route('/api/ids-how-it-works')
def ids_how_it_works():
    """Get detailed explanation of how NIDS works"""
    return jsonify({
        'overview': 'A Network Intrusion Detection System (NIDS) monitors network traffic for suspicious patterns and unauthorized access attempts.',
        'components': [
            {
                'name': 'Packet Sniffer',
                'description': 'Captures network packets from the network interface',
                'function': 'Collects raw network traffic data'
            },
            {
                'name': 'Preprocessor',
                'description': 'Normalizes and organizes packet data for analysis',
                'function': 'Reassembles fragmented packets, handles encryption'
            },
            {
                'name': 'Detection Engine',
                'description': 'Analyzes packets against threat definitions',
                'function': 'Identifies malicious patterns and anomalies'
            },
            {
                'name': 'Alert System',
                'description': 'Generates alerts for detected threats',
                'function': 'Notifies administrators and logs incidents'
            },
            {
                'name': 'Logging Module',
                'description': 'Records all network events and alerts',
                'function': 'Provides audit trail and historical analysis'
            }
        ],
        'workflow': [
            'Monitor incoming network traffic continuously',
            'Capture and store packets in memory buffer',
            'Preprocess packets (reassemble, normalize)',
            'Compare against detection signatures and rules',
            'Perform anomaly analysis on behavioral patterns',
            'Generate alerts for suspicious activity',
            'Log all events for audit and analysis',
            'Maintain statistics and threat reports'
        ],
        'advantages': [
            'Real-time threat detection and alerting',
            'Network-wide visibility and monitoring',
            'Non-intrusive passive monitoring',
            'Detects attacks across multiple protocols',
            'Cost-effective compared to other security solutions'
        ],
        'limitations': [
            'Cannot detect attacks on encrypted traffic',
            'Performance impact on high-traffic networks',
            'High false positive rate with signature methods',
            'Requires skilled personnel for tuning',
            'Cannot prevent attacks (only detect and alert)'
        ]
    })

@app.route('/api/threat-intelligence')
def threat_intelligence():
    """Get threat intelligence and statistics"""
    total_packets = network_state['stats']['total_packets']
    if total_packets == 0:
        return jsonify({'error': 'No data yet'}), 400
    
    attack_distribution = {}
    for threat in network_state['threats']:
        attack_type = threat['threat_type']
        attack_distribution[attack_type] = attack_distribution.get(attack_type, 0) + 1
    
    detection_methods_used = {}
    for threat in network_state['threats']:
        method = threat['detection_method']
        detection_methods_used[method] = detection_methods_used.get(method, 0) + 1
    
    return jsonify({
        'total_packets_analyzed': total_packets,
        'total_threats_detected': network_state['stats']['total_threats'],
        'detection_rate': round((network_state['stats']['total_threats'] / total_packets * 100), 2),
        'threat_breakdown': attack_distribution,
        'detection_methods_efficiency': detection_methods_used,
        'severity_distribution': network_state['stats']['threat_severity']
    })

@app.route('/api/report')
def generate_report():
    """Generate a downloadable CSV report of network threats"""
    # Create CSV in memory
    output = io.StringIO()
    writer = csv.writer(output)
    
    # Write header section
    writer.writerow(['Network Intrusion Detection System (NIDS) - Report'])
    writer.writerow(['Generated:', datetime.now().strftime('%Y-%m-%d %H:%M:%S')])
    writer.writerow([])
    
    # Write network statistics
    writer.writerow(['NETWORK STATISTICS'])
    writer.writerow(['Total Packets', network_state['stats']['total_packets']])
    writer.writerow(['Total Threats', network_state['stats']['total_threats']])
    writer.writerow(['Normal Traffic', network_state['stats']['normal_traffic']])
    writer.writerow(['Malicious Traffic', network_state['stats']['malicious_traffic']])
    writer.writerow([])
    
    # Write threat severity distribution
    writer.writerow(['THREAT SEVERITY DISTRIBUTION'])
    writer.writerow(['Severity', 'Count'])
    writer.writerow(['Critical', network_state['stats']['threat_severity']['critical']])
    writer.writerow(['High', network_state['stats']['threat_severity']['high']])
    writer.writerow(['Medium', network_state['stats']['threat_severity']['medium']])
    writer.writerow(['Low', network_state['stats']['threat_severity']['low']])
    writer.writerow([])
    
    # Write detected threats
    writer.writerow(['DETECTED THREATS'])
    writer.writerow(['Timestamp', 'Threat Type', 'Severity', 'Source IP', 'Destination IP', 'Port', 'Protocol', 'Detection Method', 'Confidence'])
    
    for threat in network_state['threats']:
        writer.writerow([
            threat['timestamp'],
            threat['threat_type'],
            threat['severity'],
            threat['source_ip'],
            threat['dest_ip'],
            threat['port'],
            threat['protocol'],
            threat['detection_method'],
            threat['confidence']
        ])
    
    # Get the CSV content
    csv_content = output.getvalue()
    output.close()
    
    # Create response with CSV file
    filename = f'nids_report_{datetime.now().strftime("%Y%m%d_%H%M%S")}.csv'
    
    return Response(
        csv_content,
        mimetype='text/csv',
        headers={
            'Content-Disposition': f'attachment; filename={filename}',
            'Content-Type': 'text/csv; charset=utf-8'
        }
    )

if __name__ == '__main__':
    print("=" * 60)
    print("Network Intrusion Detection System (NIDS)")
    print("Educational Simulation")
    print("=" * 60)
    print("Starting server at http://localhost:5000")
    print("=" * 60)
    app.run(debug=True, host='localhost', port=5000)
