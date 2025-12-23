// Spreadsheet Reality Check App
const mockData = [
  { metric: 'Revenue', current: '$2.4M', previous: '$2.1M', change: '+14.3%', positive: true, status: 'ok' },
  { metric: 'Operating Costs', current: '$890K', previous: '$720K', change: '+23.6%', positive: false, status: 'alert', anomaly: true },
  { metric: 'Net Margin', current: '18.2%', previous: '22.1%', change: '-3.9%', positive: false, status: 'warning', anomaly: true },
  { metric: 'Customer Count', current: '1,247', previous: '1,180', change: '+5.7%', positive: true, status: 'ok' },
  { metric: 'Churn Rate', current: '4.2%', previous: '3.1%', change: '+1.1%', positive: false, status: 'warning', anomaly: true },
  { metric: 'ARPU', current: '$1,924', previous: '$1,780', change: '+8.1%', positive: true, status: 'ok' }
];

const narrative = [
  { icon: '📈', title: 'Revenue Growth', content: 'Revenue increased 14.3% driven primarily by expansion deals (+$180K) and new logo acquisition (+$120K). Enterprise segment showed strongest performance with 23% growth.' },
  { icon: '⚠️', title: 'Cost Increase Alert', content: 'Operating costs spiked 23.6% due to: (1) Infrastructure scaling for new enterprise clients (+$95K), (2) Hiring 3 senior engineers (+$45K), (3) One-time security audit ($30K). Expect costs to normalize next quarter.' },
  { icon: '📉', title: 'Margin Compression', content: 'Net margin declined from 22.1% to 18.2% primarily due to the cost spike above. However, CAC payback improved to 11 months from 14 months, suggesting healthy unit economics.' },
  { icon: '🔄', title: 'Churn Uptick', content: 'Churn increased to 4.2% due to 3 mid-market accounts citing pricing concerns. Recommendation: Review mid-market pricing tier and consider annual commitment discounts.' }
];

document.addEventListener('DOMContentLoaded', () => {
  renderTable();
  renderNarrative();
});

function renderTable() {
  const tbody = document.getElementById('table-body');
  tbody.innerHTML = mockData.map(row => `
    <tr class="${row.anomaly ? 'anomaly' : ''} ${row.positive && row.status === 'ok' ? 'positive' : ''}">
      <td><strong>${row.metric}</strong></td>
      <td>${row.current}</td>
      <td>${row.previous}</td>
      <td class="${row.positive ? 'change-positive' : 'change-negative'}">${row.change}</td>
      <td class="status-${row.status}">${row.status === 'ok' ? '✓ OK' : row.status === 'warning' ? '⚠ Review' : '🔴 Alert'}</td>
    </tr>
  `).join('');
}

function renderNarrative() {
  const container = document.getElementById('narrative-content');
  container.innerHTML = narrative.map(section => `
    <div class="narrative-section">
      <h4><span>${section.icon}</span> ${section.title}</h4>
      <p>${section.content}</p>
    </div>
  `).join('');
}

function generateDeck() {
  showToast('Generating ops review deck...');
  setTimeout(() => showToast('Deck generated! Downloading...'), 2000);
}

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:var(--bg-tertiary);color:var(--text-primary);padding:12px 24px;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.3);z-index:1000;opacity:0;transition:opacity 0.3s;';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = '1';
  setTimeout(() => { toast.style.opacity = '0'; }, 2000);
}
