// Network Intrusion Detection System - Frontend Script

// API Base URL
const API_BASE = 'http://localhost:5000/api';

// DOM Elements
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');
const lastUpdateEl = document.getElementById('lastUpdate');
const downloadBtn = document.getElementById('downloadReport');

// Tab Navigation
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabName = button.getAttribute('data-tab');
        showTab(tabName);
    });
});

// Download Report Functionality
downloadBtn.addEventListener('click', async () => {
    try {
        const response = await fetch(`${API_BASE}/report`);
        
        if (!response.ok) {
            throw new Error('Failed to generate report');
        }
        
        // Get the blob from response
        const blob = await response.blob();
        
        // Create a link to download
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        
        // Get filename from Content-Disposition header or generate one
        const contentDisposition = response.headers.get('Content-Disposition');
        let filename = `nids_report_${new Date().toISOString().slice(0,19).replace(/:/g, '-')}.csv`;
        if (contentDisposition) {
            const filenameMatch = contentDisposition.match(/filename=(.+)/);
            if (filenameMatch) {
                filename = filenameMatch[1];
            }
        }
        
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        
        // Cleanup
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
    } catch (error) {
        console.error('Error downloading report:', error);
        alert('Failed to download report. Please try again.');
    }
});

function showTab(tabName) {
    // Hide all tabs
    tabContents.forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from all buttons
    tabButtons.forEach(button => {
        button.classList.remove('active');
    });

    // Show selected tab
    const selectedTab = document.getElementById(`${tabName}-tab`);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Activate button
    const selectedButton = document.querySelector(`[data-tab="${tabName}"]`);
    if (selectedButton) {
        selectedButton.classList.add('active');
    }

    // Load specific tab data
    if (tabName === 'education') {
        loadEducationContent();
    } else if (tabName === 'statistics') {
        loadStatistics();
    }
}

// Update last update time
function updateTimestamp() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour12: false });
    lastUpdateEl.textContent = `Last updated: ${timeStr}`;
}

// Fetch Dashboard Data
async function updateDashboard() {
    try {
        const response = await fetch(`${API_BASE}/dashboard`);
        const data = await response.json();

        // Update stats
        document.getElementById('totalPackets').textContent = data.stats.total_packets;
        document.getElementById('totalThreats').textContent = data.stats.total_threats;
        document.getElementById('threatRate').textContent = data.threat_rate + '%';
        document.getElementById('normalTraffic').textContent = data.stats.normal_traffic;

        // Update severity distribution
        const maxSeverity = Math.max(
            data.stats.threat_severity.critical,
            data.stats.threat_severity.high,
            data.stats.threat_severity.medium,
            data.stats.threat_severity.low,
            1
        );

        document.getElementById('criticalFill').style.width = 
            (data.stats.threat_severity.critical / maxSeverity * 100) + '%';
        document.getElementById('highFill').style.width = 
            (data.stats.threat_severity.high / maxSeverity * 100) + '%';
        document.getElementById('mediumFill').style.width = 
            (data.stats.threat_severity.medium / maxSeverity * 100) + '%';
        document.getElementById('lowFill').style.width = 
            (data.stats.threat_severity.low / maxSeverity * 100) + '%';

        document.getElementById('criticalCount').textContent = data.stats.threat_severity.critical;
        document.getElementById('highCount').textContent = data.stats.threat_severity.high;
        document.getElementById('mediumCount').textContent = data.stats.threat_severity.medium;
        document.getElementById('lowCount').textContent = data.stats.threat_severity.low;

        // Update packet stream
        updatePacketStream(data.packets);

        // Update recent threats
        updateRecentThreats(data.recent_threats);

        // Update threat table if visible
        updateThreatTable(data.recent_threats);

        // Update packet table if visible
        updatePacketTable(data.packets);

        updateTimestamp();
    } catch (error) {
        console.error('Error updating dashboard:', error);
    }
}

// Update Packet Stream
function updatePacketStream(packets) {
    const stream = document.getElementById('packetStream');
    
    if (packets.length === 0) {
        stream.innerHTML = '<div class="empty-state">Waiting for packets...</div>';
        return;
    }

    stream.innerHTML = packets.map(packet => {
        const threatClass = packet.is_threat ? 'threat' : '';
        const icon = packet.is_threat ? '⚠️' : '✓';
        const time = new Date(packet.timestamp).toLocaleTimeString('en-US', { hour12: false });
        
        return `
            <div class="packet-item ${threatClass}">
                <div>${icon} ${time}</div>
                <div class="packet-meta">
                    <span>${packet.source_ip}</span>
                    <span>→</span>
                    <span>${packet.dest_ip}</span>
                    <span>${packet.protocol}</span>
                    <span class="port">:${packet.port}</span>
                </div>
            </div>
        `;
    }).join('');
}

// Update Recent Threats
function updateRecentThreats(threats) {
    const list = document.getElementById('recentThreats');
    
    if (threats.length === 0) {
        list.innerHTML = '<div class="empty-state">No threats detected yet</div>';
        return;
    }

    list.innerHTML = threats.map(threat => {
        const time = new Date(threat.timestamp).toLocaleTimeString('en-US', { hour12: false });
        
        return `
            <div class="threat-item">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <strong>${threat.threat_type}</strong>
                    <span class="threat-severity ${threat.severity}">${threat.severity.toUpperCase()}</span>
                </div>
                <div class="threat-meta">
                    <span><strong>Time:</strong> ${time}</span>
                    <span><strong>Source:</strong> ${threat.source_ip}</span>
                    <span><strong>Port:</strong> ${threat.port}</span>
                    <span><strong>Method:</strong> ${threat.detection_method}</span>
                    <span><strong>Confidence:</strong> ${(threat.confidence * 100).toFixed(0)}%</span>
                </div>
            </div>
        `;
    }).join('');
}

// Update Threat Table
function updateThreatTable(threats) {
    const tbody = document.getElementById('threatTableBody');
    
    if (threats.length === 0) {
        tbody.innerHTML = '<tr class="empty-row"><td colspan="8">No threats detected yet</td></tr>';
        return;
    }

    tbody.innerHTML = threats.map(threat => {
        const time = new Date(threat.timestamp).toLocaleTimeString('en-US', { hour12: false });
        
        return `
            <tr>
                <td>${time}</td>
                <td><strong>${threat.threat_type}</strong></td>
                <td><span class="severity-badge ${threat.severity}">${threat.severity}</span></td>
                <td>${threat.source_ip}</td>
                <td>${threat.dest_ip}</td>
                <td>${threat.port}</td>
                <td>${threat.detection_method}</td>
                <td>${(threat.confidence * 100).toFixed(0)}%</td>
            </tr>
        `;
    }).join('');
}

// Update Packet Table
function updatePacketTable(packets) {
    const tbody = document.getElementById('packetTableBody');
    
    if (packets.length === 0) {
        tbody.innerHTML = '<tr class="empty-row"><td colspan="7">No packets received yet</td></tr>';
        return;
    }

    tbody.innerHTML = packets.map(packet => {
        const time = new Date(packet.timestamp).toLocaleTimeString('en-US', { hour12: false });
        const status = packet.is_threat ? 'Malicious' : 'Normal';
        const badgeClass = packet.is_threat ? 'threat' : 'normal';
        
        return `
            <tr>
                <td>${time}</td>
                <td>${packet.source_ip}</td>
                <td>${packet.dest_ip}</td>
                <td>${packet.protocol}</td>
                <td>${packet.port}</td>
                <td>${packet.packet_size}</td>
                <td><span class="status-badge ${badgeClass}">${status}</span></td>
            </tr>
        `;
    }).join('');
}

// Load Education Content
async function loadEducationContent() {
    try {
        const [idsInfo, detectionMethods, attackTypes] = await Promise.all([
            fetch(`${API_BASE}/ids-how-it-works`).then(r => r.json()),
            fetch(`${API_BASE}/detection-methods`).then(r => r.json()),
            fetch(`${API_BASE}/attack-types`).then(r => r.json())
        ]);

        // Load detection methods
        const detectionMethodsEl = document.getElementById('detectionMethods');
        if (detectionMethods.methods) {
            detectionMethodsEl.innerHTML = detectionMethods.methods.map(method => `
                <div class="detection-method">
                    <h4>🔍 ${method.name}</h4>
                    <p class="detection-method-desc">${method.description}</p>
                    <div class="detection-method-lists">
                        <div class="detection-method-list">
                            <h5>✓ Advantages</h5>
                            <ul>
                                ${method.pros.map(pro => `<li>${pro}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="detection-method-list">
                            <h5>✗ Disadvantages</h5>
                            <ul>
                                ${method.cons.map(con => `<li>${con}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Load attack types
        const attackTypesEl = document.getElementById('attackTypesList');
        const attackTypesList = Object.entries(attackTypes).map(([type, info]) => `
            <div class="attack-type">
                <h4>🚨 ${type}</h4>
                <p class="attack-type-desc"><strong>Description:</strong> ${info.description}</p>
                <p class="attack-type-desc"><strong>Severity:</strong> 
                    <span class="severity-badge ${info.severity}">${info.severity}</span>
                </p>
                <div class="attack-type-detection">
                    <strong>Detection Method:</strong> ${info.detection}
                </div>
            </div>
        `).join('');
        
        attackTypesEl.innerHTML = attackTypesList;

    } catch (error) {
        console.error('Error loading education content:', error);
    }
}

// Load Statistics
async function loadStatistics() {
    try {
        const response = await fetch(`${API_BASE}/threat-intelligence`);
        const data = await response.json();

        if (data.error) {
            document.querySelector('.statistics-section').innerHTML = 
                '<p style="text-align: center;">No data available yet. Waiting for network traffic...</p>';
            return;
        }

        // Update analysis overview
        document.getElementById('statsAnalyzed').textContent = data.total_packets_analyzed;
        document.getElementById('statsIdentified').textContent = data.total_threats_detected;
        document.getElementById('statsRate').textContent = data.detection_rate.toFixed(2) + '%';

        // Update threat breakdown
        const threatBreakdown = document.getElementById('threatBreakdown');
        const breakdownHTML = Object.entries(data.threat_breakdown)
            .map(([type, count]) => `
                <div class="threat-breakdown-item">
                    <span>${type}</span>
                    <span>${count}</span>
                </div>
            `)
            .join('');
        threatBreakdown.innerHTML = breakdownHTML || '<p>No threats yet</p>';

        // Update detection efficiency
        const detectionEfficiency = document.getElementById('detectionEfficiency');
        const efficiencyHTML = Object.entries(data.detection_methods_efficiency)
            .map(([method, count]) => `
                <div class="efficiency-item">
                    <span>${method}</span>
                    <span>${count}</span>
                </div>
            `)
            .join('');
        detectionEfficiency.innerHTML = efficiencyHTML || '<p>No data yet</p>';

        // Update severity breakdown
        document.getElementById('sevCritical').textContent = data.severity_distribution.critical;
        document.getElementById('sevHigh').textContent = data.severity_distribution.high;
        document.getElementById('sevMedium').textContent = data.severity_distribution.medium;
        document.getElementById('sevLow').textContent = data.severity_distribution.low;

    } catch (error) {
        console.error('Error loading statistics:', error);
    }
}

// Filter functionality
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', async function() {
        const filterType = this.getAttribute('data-filter');
        const section = this.closest('[class*="detailed"]') || this.closest('[class*="section"]');
        
        // Update active button
        this.parentElement.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.remove('active');
        });
        this.classList.add('active');

        // Filter logic would go here
        // For now, just show/hide rows based on filter
        if (this.parentElement.classList.contains('threat-filters')) {
            const rows = document.querySelectorAll('.threat-table tbody tr:not(.empty-row)');
            rows.forEach(row => {
                if (filterType === 'all') {
                    row.style.display = '';
                } else {
                    const severity = row.querySelector('.severity-badge')?.textContent.toLowerCase() || '';
                    if (severity === filterType) {
                        row.style.display = '';
                    } else {
                        row.style.display = 'none';
                    }
                }
            });
        }
    });
});

// Auto-refresh dashboard
setInterval(() => {
    if (document.getElementById('dashboard-tab').classList.contains('active')) {
        updateDashboard();
    }
}, 1500); // Update every 1.5 seconds

// Initial load
window.addEventListener('load', () => {
    updateDashboard();
    console.log('NIDS Dashboard loaded successfully');
});
