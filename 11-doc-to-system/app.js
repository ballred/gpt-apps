// Doc-to-System App
const mockFields = [
  { label: 'Invoice #', value: 'INV-2024-0847', confidence: 'high' },
  { label: 'Vendor', value: 'Acme Corp', confidence: 'high' },
  { label: 'Date', value: 'Dec 20, 2024', confidence: 'high' },
  { label: 'Due Date', value: 'Jan 20, 2025', confidence: 'high' },
  { label: 'Subtotal', value: '$11,500.00', confidence: 'high' },
  { label: 'Tax', value: '$950.00', confidence: 'medium' },
  { label: 'Total', value: '$12,450.00', confidence: 'high' },
  { label: 'PO Number', value: 'PO-2024-1234', confidence: 'medium' }
];

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.sidebar-item[data-type]').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.sidebar-item[data-type]').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });
});

function processDocument() {
  const btn = document.querySelector('.upload-container .btn-primary');
  btn.innerHTML = '<div class="spinner" style="width:16px;height:16px;border-width:2px;"></div> Processing...';
  btn.disabled = true;

  setTimeout(() => {
    document.getElementById('upload-view').style.display = 'none';
    document.getElementById('results-view').style.display = 'block';
    renderFields();
    btn.innerHTML = 'Extract Data';
    btn.disabled = false;
    showToast('Document processed successfully!');
  }, 2000);
}

function renderFields() {
  const container = document.getElementById('fields-list');
  container.innerHTML = mockFields.map(f => `
    <div class="field-item">
      <span class="field-label">${f.label}</span>
      <span class="field-value">${f.value}</span>
      <span class="field-confidence confidence-${f.confidence}">${f.confidence === 'high' ? '99%' : '87%'}</span>
      <button class="field-edit">Edit</button>
    </div>
  `).join('');
}

function pushTo(system) {
  showToast(`Pushing to ${system}...`);
  setTimeout(() => showToast(`Data pushed to ${system} successfully!`), 1500);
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
