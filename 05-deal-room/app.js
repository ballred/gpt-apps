// Deal Room Copilot App
const requirements = [
  { id: 1, title: 'SOC 2 Type II Compliance', category: 'Security', status: 'complete' },
  { id: 2, title: 'GDPR Data Processing', category: 'Compliance', status: 'complete' },
  { id: 3, title: 'SSO Integration (SAML/OIDC)', category: 'Technical', status: 'complete' },
  { id: 4, title: '99.9% Uptime SLA', category: 'Operations', status: 'complete' },
  { id: 5, title: 'Custom Data Retention', category: 'Compliance', status: 'partial' },
  { id: 6, title: 'On-premise Deployment', category: 'Technical', status: 'missing' },
  { id: 7, title: 'API Rate Limits 10K/min', category: 'Technical', status: 'complete' },
  { id: 8, title: 'Dedicated Support Manager', category: 'Support', status: 'complete' }
];

const gaps = [
  { text: 'On-premise deployment not currently supported', severity: 'high' },
  { text: 'Custom retention requires enterprise add-on', severity: 'medium' }
];

document.addEventListener('DOMContentLoaded', () => {
  renderRequirements();
  renderResponse();
  renderGaps();
});

function renderRequirements() {
  const container = document.getElementById('requirements-list');
  container.innerHTML = requirements.map(req => `
    <div class="requirement-item" onclick="selectRequirement(${req.id})">
      <div class="req-status ${req.status}">${req.status === 'complete' ? '✓' : req.status === 'partial' ? '◐' : '✗'}</div>
      <div class="req-content">
        <div class="req-title">${req.title}</div>
        <div class="req-category">${req.category}</div>
      </div>
    </div>
  `).join('');
}

function renderResponse() {
  document.getElementById('response-content').innerHTML = `
    <div class="response-section">
      <h4>Security & Compliance</h4>
      <p>Our platform maintains SOC 2 Type II certification with annual audits. We are fully GDPR compliant with Data Processing Agreements available for all enterprise customers. All data is encrypted at rest (AES-256) and in transit (TLS 1.3).</p>
    </div>
    <div class="response-section">
      <h4>Technical Capabilities</h4>
      <p>We support SSO integration via SAML 2.0 and OpenID Connect. Our API supports up to 10,000 requests per minute on enterprise plans with burst capacity available. Current deployment is cloud-only (AWS/GCP multi-region).</p>
    </div>
    <div class="response-section">
      <h4>Support & SLA</h4>
      <p>Enterprise customers receive a dedicated Customer Success Manager with 99.9% uptime SLA (99.95% available with premium support). 24/7 support via phone, email, and dedicated Slack channel.</p>
    </div>
  `;
}

function renderGaps() {
  document.getElementById('gaps-list').innerHTML = gaps.map(gap => `
    <div class="gap-item"><span>•</span><span>${gap.text}</span></div>
  `).join('');
}

function selectRequirement(id) {
  document.querySelectorAll('.requirement-item').forEach((item, i) => {
    item.classList.toggle('active', requirements[i].id === id);
  });
}

function regenerate() { showToast('Regenerating response...'); setTimeout(() => showToast('Response updated!'), 1500); }
function exportProposal() { showToast('Exporting proposal as PDF...'); setTimeout(() => showToast('Proposal exported!'), 2000); }

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) { toast = document.createElement('div'); toast.id = 'toast'; toast.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:var(--bg-tertiary);color:var(--text-primary);padding:12px 24px;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.3);z-index:1000;opacity:0;transition:opacity 0.3s;'; document.body.appendChild(toast); }
  toast.textContent = message; toast.style.opacity = '1'; setTimeout(() => { toast.style.opacity = '0'; }, 2000);
}
