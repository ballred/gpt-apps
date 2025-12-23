// Creative Brief Pipeline App
const mockAssets = {
  headlines: [
    'Your AI Copilot is Ready for Takeoff',
    'Work Smarter. Ship Faster. Sleep Better.',
    'The Future of Work Just Got an Upgrade'
  ],
  copy: [
    { label: 'Email Subject', text: 'Introducing AI-powered workflows that actually work' },
    { label: 'Hero Copy', text: 'Transform your team\'s productivity with intelligent automation. Our new AI features learn your patterns and anticipate your needs—so you can focus on what matters.' },
    { label: 'CTA Button', text: 'Start Your Free Trial →' }
  ],
  visuals: [
    { icon: '🚀', title: 'Launch Visual', desc: 'Hero image with rocket/growth theme' },
    { icon: '🤖', title: 'AI Illustration', desc: 'Friendly robot assistant concept' },
    { icon: '📊', title: 'Dashboard Preview', desc: 'Product screenshot with highlights' }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  renderAssets();
});

function renderAssets() {
  document.getElementById('headlines').innerHTML = mockAssets.headlines.map(h => `
    <div class="headline-item">
      <span class="headline-text">${h}</span>
      <div class="headline-actions">
        <button class="btn btn-ghost btn-sm" onclick="copyText('${h}')">📋</button>
        <button class="btn btn-ghost btn-sm">✏️</button>
      </div>
    </div>
  `).join('');

  document.getElementById('copy-variants').innerHTML = mockAssets.copy.map(c => `
    <div class="copy-item">
      <div class="copy-label">${c.label}</div>
      <div class="copy-text">${c.text}</div>
    </div>
  `).join('');

  document.getElementById('visuals').innerHTML = mockAssets.visuals.map(v => `
    <div class="visual-card">
      <div class="visual-placeholder">${v.icon}</div>
      <div class="visual-info">
        <div class="visual-title">${v.title}</div>
        <div class="visual-desc">${v.desc}</div>
      </div>
    </div>
  `).join('');
}

function generateAssets() {
  showToast('Generating creative assets...');
  setTimeout(() => {
    showToast('Assets generated! Scroll to see results.');
    renderAssets();
  }, 2000);
}

function copyText(text) {
  navigator.clipboard.writeText(text);
  showToast('Copied to clipboard!');
}

function exportAssets() { showToast('Exporting to Figma...'); setTimeout(() => showToast('Assets exported to Figma!'), 1500); }

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) { toast = document.createElement('div'); toast.id = 'toast'; toast.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:var(--bg-tertiary);color:var(--text-primary);padding:12px 24px;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.3);z-index:1000;opacity:0;transition:opacity 0.3s;'; document.body.appendChild(toast); }
  toast.textContent = message; toast.style.opacity = '1'; setTimeout(() => { toast.style.opacity = '0'; }, 2000);
}
