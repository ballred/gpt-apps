// Compliance Interpreter App
const mockChecklist = [
  { title: 'Data Encryption at Rest', detail: 'AES-256 encryption required', status: 'pass' },
  { title: 'Data Encryption in Transit', detail: 'TLS 1.2+ required', status: 'pass' },
  { title: 'Data Retention Policy', detail: 'Max 7 years for financial data', status: 'pass' },
  { title: 'Cross-border Transfer', detail: 'SCCs required for EU-US', status: 'warn' },
  { title: 'Right to Deletion', detail: 'Must honor within 30 days', status: 'pass' },
  { title: 'Consent Management', detail: 'Explicit opt-in required', status: 'fail' }
];

const mockAnswer = {
  status: 'Conditional',
  statusClass: 'warning',
  content: `<p>Storing EU customer data in US servers is <strong>permitted with conditions</strong> under GDPR.</p>
<p>You must implement one of the following transfer mechanisms:</p>
<ul>
<li>Standard Contractual Clauses (SCCs) - <em>Recommended</em></li>
<li>Binding Corporate Rules (BCRs)</li>
<li>Explicit user consent with clear disclosure</li>
</ul>
<p>Additionally, you must conduct a Transfer Impact Assessment (TIA) to evaluate US surveillance laws and implement supplementary measures if needed.</p>`,
  citations: [
    { icon: '🏛️', title: 'GDPR Article 46', source: 'Transfers subject to appropriate safeguards' },
    { icon: '📋', title: 'Internal Policy DP-003', source: 'Data Transfer Requirements' },
    { icon: '📄', title: 'Schrems II Decision', source: 'EU Court of Justice ruling on US transfers' }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  renderChecklist();
});

function renderChecklist() {
  document.getElementById('checklist').innerHTML = mockChecklist.map(item => `
    <div class="check-item">
      <span class="check-status ${item.status}">${item.status === 'pass' ? '✓' : item.status === 'warn' ? '⚠' : '✗'}</span>
      <div class="check-content">
        <div class="check-title">${item.title}</div>
        <div class="check-detail">${item.detail}</div>
      </div>
    </div>
  `).join('');
}

function submitQuery() {
  const query = document.getElementById('query-input').value;
  if (!query.trim()) { showToast('Please enter a question'); return; }

  showToast('Analyzing compliance requirements...');
  setTimeout(() => {
    const section = document.getElementById('answer-section');
    section.style.display = 'block';
    document.getElementById('answer-status').textContent = mockAnswer.status;
    document.getElementById('answer-status').className = `badge badge-${mockAnswer.statusClass}`;
    document.getElementById('answer-content').innerHTML = mockAnswer.content;
    document.getElementById('citations-list').innerHTML = mockAnswer.citations.map(c => `
      <div class="citation-item">
        <span class="citation-icon">${c.icon}</span>
        <div><strong>${c.title}</strong><br><span class="text-muted">${c.source}</span></div>
      </div>
    `).join('');
  }, 1500);
}

function uploadDoc() { showToast('Document upload coming soon'); }

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) { toast = document.createElement('div'); toast.id = 'toast'; toast.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:var(--bg-tertiary);color:var(--text-primary);padding:12px 24px;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.3);z-index:1000;opacity:0;transition:opacity 0.3s;'; document.body.appendChild(toast); }
  toast.textContent = message; toast.style.opacity = '1'; setTimeout(() => { toast.style.opacity = '0'; }, 2000);
}
