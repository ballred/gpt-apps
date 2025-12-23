// Decision Journal - App Logic

// Mock decision data
const mockDecisions = [
  {
    id: 1,
    title: 'Migrate to microservices architecture',
    date: '2024-12-15',
    context: 'Our monolithic application is becoming difficult to scale and deploy. Team velocity has decreased as the codebase grows.',
    alternatives: [
      'Keep monolith and optimize',
      'Migrate to microservices (chosen)',
      'Adopt modular monolith pattern'
    ],
    chosen: 1,
    confidence: 'medium',
    assumptions: [
      'Team can handle increased operational complexity',
      'Inter-service communication latency is acceptable',
      'We have budget for additional infrastructure'
    ],
    metrics: [
      'Deployment frequency increases by 2x',
      'Mean time to recovery decreases by 50%',
      'Developer satisfaction improves'
    ],
    reviewDate: '2025-03-15',
    status: 'pending',
    outcome: null
  },
  {
    id: 2,
    title: 'Hire senior engineer vs two juniors',
    date: '2024-11-20',
    context: 'Need to expand the team. Budget allows for one senior or two junior engineers.',
    alternatives: [
      'One senior engineer (chosen)',
      'Two junior engineers',
      'One mid-level + contractor'
    ],
    chosen: 0,
    confidence: 'high',
    assumptions: [
      'Senior can mentor existing team',
      'Quality > quantity for current needs',
      'Senior will stay at least 2 years'
    ],
    metrics: [
      'Code review quality improves',
      'Junior team members level up faster',
      'Critical bugs decrease by 30%'
    ],
    reviewDate: '2025-02-20',
    status: 'validated',
    outcome: {
      success: true,
      notes: 'Sarah joined and has been exceptional. Team velocity up 40%, she\'s mentoring two juniors effectively.'
    }
  },
  {
    id: 3,
    title: 'Switch from REST to GraphQL',
    date: '2024-10-01',
    context: 'Frontend team complains about over-fetching and multiple round trips. Mobile app performance suffers.',
    alternatives: [
      'Optimize existing REST endpoints',
      'Adopt GraphQL (chosen)',
      'Implement BFF pattern'
    ],
    chosen: 1,
    confidence: 'medium',
    assumptions: [
      'Team can learn GraphQL quickly',
      'Tooling is mature enough',
      'Performance benefits outweigh complexity'
    ],
    metrics: [
      'API response payload size decreases 50%',
      'Mobile app load time improves',
      'Frontend development speed increases'
    ],
    reviewDate: '2025-01-01',
    status: 'validated',
    outcome: {
      success: true,
      notes: 'GraphQL adoption successful. Payload sizes down 60%, mobile perf improved significantly.'
    }
  },
  {
    id: 4,
    title: 'Use Kubernetes vs managed PaaS',
    date: '2024-09-15',
    context: 'Need to modernize deployment infrastructure. Evaluating self-managed K8s vs fully managed platform.',
    alternatives: [
      'Self-managed Kubernetes',
      'Managed Kubernetes (EKS/GKE)',
      'Fully managed PaaS (chosen)'
    ],
    chosen: 2,
    confidence: 'high',
    assumptions: [
      'PaaS limitations won\'t block us',
      'Cost is acceptable for reduced ops burden',
      'Vendor lock-in risk is manageable'
    ],
    metrics: [
      'DevOps time on infrastructure < 20%',
      'Deployment reliability > 99.5%',
      'Cost stays within 120% of current'
    ],
    reviewDate: '2024-12-15',
    status: 'validated',
    outcome: {
      success: false,
      notes: 'Hit PaaS limitations sooner than expected. Now migrating to managed K8s. Lost 2 months.'
    }
  }
];

// App state
let state = {
  decisions: [...mockDecisions],
  selectedDecision: mockDecisions[0],
  filter: 'all',
  view: 'detail'
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderDecisionList();
  renderDecisionDetail(state.selectedDecision);
  setupEventListeners();
  setDefaultReviewDate();
});

function setupEventListeners() {
  // Filter selection
  document.querySelectorAll('.filter-list .sidebar-item').forEach(item => {
    item.addEventListener('click', () => {
      setFilter(item.dataset.filter);
    });
  });
}

function setFilter(filter) {
  state.filter = filter;

  document.querySelectorAll('.filter-list .sidebar-item').forEach(item => {
    item.classList.toggle('active', item.dataset.filter === filter);
  });

  renderDecisionList();
}

function renderDecisionList() {
  const container = document.getElementById('decision-list');
  let decisions = state.decisions;

  // Apply filter
  if (state.filter === 'pending') {
    decisions = decisions.filter(d => d.status === 'pending');
  } else if (state.filter === 'validated') {
    decisions = decisions.filter(d => d.status === 'validated');
  }

  container.innerHTML = decisions.map(decision => `
    <div class="decision-item ${decision.id === state.selectedDecision?.id ? 'active' : ''}"
         onclick="selectDecision(${decision.id})">
      <div class="decision-item-title">${decision.title}</div>
      <div class="decision-item-meta">
        <span>${formatDate(decision.date)}</span>
        <span class="badge ${getStatusBadge(decision.status)}">${decision.status}</span>
      </div>
    </div>
  `).join('');
}

function selectDecision(id) {
  state.selectedDecision = state.decisions.find(d => d.id === id);
  state.view = 'detail';

  document.getElementById('new-decision-view').style.display = 'none';
  document.getElementById('decision-detail-view').style.display = 'block';

  renderDecisionList();
  renderDecisionDetail(state.selectedDecision);
}

function renderDecisionDetail(decision) {
  const container = document.getElementById('decision-detail');

  container.innerHTML = `
    <div class="decision-header">
      <h2 class="decision-title">${decision.title}</h2>
      <div class="decision-meta">
        <div class="decision-meta-item">
          <span>📅</span>
          <span>${formatDate(decision.date)}</span>
        </div>
        <div class="decision-meta-item">
          <span>🎯</span>
          <span>Confidence: ${capitalizeFirst(decision.confidence)}</span>
        </div>
        <div class="decision-meta-item">
          <span class="badge ${getStatusBadge(decision.status)}">${decision.status}</span>
        </div>
      </div>
    </div>

    <div class="decision-section">
      <h3 class="decision-section-title">Context</h3>
      <div class="decision-section-content">${decision.context}</div>
    </div>

    <div class="decision-section">
      <h3 class="decision-section-title">Alternatives Considered</h3>
      <div class="alternatives-display">
        ${decision.alternatives.map((alt, i) => `
          <div class="alternative-display-item ${i === decision.chosen ? 'chosen' : ''}">
            <span class="alternative-number">${i + 1}</span>
            <span>${alt}</span>
            ${i === decision.chosen ? '<span class="badge badge-success">Chosen</span>' : ''}
          </div>
        `).join('')}
      </div>
    </div>

    <div class="decision-section">
      <h3 class="decision-section-title">Key Assumptions</h3>
      <div class="decision-section-content">
        ${decision.assumptions.map(a => `
          <div class="assumption-item">
            <span class="${decision.outcome ? (decision.outcome.success ? 'check-icon' : 'pending-icon') : 'pending-icon'}">
              ${decision.outcome ? (decision.outcome.success ? '✓' : '✗') : '○'}
            </span>
            <span>${a}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="decision-section">
      <h3 class="decision-section-title">Success Metrics</h3>
      <div class="decision-section-content">
        ${decision.metrics.map(m => `
          <div class="metric-item">
            <span class="${decision.outcome ? (decision.outcome.success ? 'check-icon' : 'pending-icon') : 'pending-icon'}">
              ${decision.outcome ? (decision.outcome.success ? '✓' : '○') : '○'}
            </span>
            <span>${m}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="decision-section">
      <h3 class="decision-section-title">Scheduled Review</h3>
      <div class="review-card">
        <div class="review-info">
          <h4>📅 ${formatDate(decision.reviewDate)}</h4>
          <p>${getReviewStatus(decision.reviewDate)}</p>
        </div>
        ${decision.status === 'pending' ? `
          <button class="btn btn-primary" onclick="recordOutcome(${decision.id})">Record Outcome</button>
        ` : ''}
      </div>
    </div>

    <div class="decision-section">
      <h3 class="decision-section-title">Outcome</h3>
      ${decision.outcome ? `
        <div class="outcome-result ${decision.outcome.success ? 'success' : 'failure'}">
          <div class="outcome-icon">${decision.outcome.success ? '✓' : '✗'}</div>
          <div class="outcome-details">
            <h4>${decision.outcome.success ? 'Decision Validated' : 'Decision Needs Revision'}</h4>
            <p>${decision.outcome.notes}</p>
          </div>
        </div>
      ` : `
        <div class="outcome-pending">
          <div class="outcome-pending-icon">⏳</div>
          <p class="text-muted">Outcome pending review on ${formatDate(decision.reviewDate)}</p>
        </div>
      `}
    </div>
  `;
}

function showNewDecision() {
  state.view = 'new';
  document.getElementById('decision-detail-view').style.display = 'none';
  document.getElementById('new-decision-view').style.display = 'block';

  // Clear active state in list
  document.querySelectorAll('.decision-item').forEach(item => {
    item.classList.remove('active');
  });
}

function showDecisionList() {
  if (state.selectedDecision) {
    selectDecision(state.selectedDecision.id);
  } else {
    document.getElementById('new-decision-view').style.display = 'none';
    document.getElementById('decision-detail-view').style.display = 'block';
  }
}

function addAlternative() {
  const list = document.getElementById('alternatives-list');
  const count = list.children.length + 1;

  const item = document.createElement('div');
  item.className = 'alternative-item';
  item.innerHTML = `
    <input type="text" class="form-input" placeholder="Alternative ${count}">
    <button type="button" class="btn btn-ghost btn-sm" onclick="removeAlternative(this)">×</button>
  `;

  list.appendChild(item);
}

function removeAlternative(btn) {
  const list = document.getElementById('alternatives-list');
  if (list.children.length > 1) {
    btn.parentElement.remove();
  }
}

function setDefaultReviewDate() {
  const reviewInput = document.getElementById('decision-review');
  const date = new Date();
  date.setMonth(date.getMonth() + 3);
  reviewInput.value = date.toISOString().split('T')[0];
}

function saveDecision(event) {
  event.preventDefault();

  const title = document.getElementById('decision-title').value;
  const context = document.getElementById('decision-context').value;
  const confidence = document.getElementById('decision-confidence').value;
  const reviewDate = document.getElementById('decision-review').value;
  const assumptions = document.getElementById('decision-assumptions').value;
  const metrics = document.getElementById('decision-metrics').value;

  const alternatives = Array.from(document.querySelectorAll('.alternative-item input'))
    .map(input => input.value)
    .filter(v => v.trim());

  const newDecision = {
    id: Date.now(),
    title,
    date: new Date().toISOString().split('T')[0],
    context,
    alternatives: alternatives.length ? alternatives : ['Option considered'],
    chosen: 0,
    confidence,
    assumptions: assumptions.split('\n').filter(a => a.trim()),
    metrics: metrics.split('\n').filter(m => m.trim()),
    reviewDate,
    status: 'pending',
    outcome: null
  };

  state.decisions.unshift(newDecision);
  state.selectedDecision = newDecision;

  // Reset form
  document.getElementById('decision-form').reset();
  setDefaultReviewDate();

  renderDecisionList();
  selectDecision(newDecision.id);

  showToast('Decision saved successfully!');
}

function runPremortem() {
  const modal = document.getElementById('premortem-modal');
  const content = document.getElementById('premortem-content');

  modal.style.display = 'flex';
  content.innerHTML = `
    <div class="typing-indicator">
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    </div>
  `;

  // Simulate AI analysis
  setTimeout(() => {
    content.innerHTML = `
      <div class="premortem-section fade-in">
        <h4><span class="risk-high">⚠️</span> High-Risk Failure Modes</h4>
        <ul>
          <li>Team lacks experience with the chosen approach, leading to extended timelines</li>
          <li>Key assumptions about market conditions prove incorrect</li>
          <li>Integration with existing systems more complex than estimated</li>
        </ul>
      </div>

      <div class="premortem-section fade-in">
        <h4><span class="risk-medium">⚡</span> Medium-Risk Concerns</h4>
        <ul>
          <li>Stakeholder alignment may shift during implementation</li>
          <li>Resource availability could become constrained</li>
          <li>Success metrics may need refinement as you learn more</li>
        </ul>
      </div>

      <div class="premortem-section fade-in">
        <h4><span class="risk-low">💡</span> Mitigation Recommendations</h4>
        <ul>
          <li>Set up weekly check-ins to validate assumptions early</li>
          <li>Define clear rollback criteria before starting</li>
          <li>Document dependencies and create contingency plans</li>
          <li>Schedule a 30-day micro-review before the full review date</li>
        </ul>
      </div>
    `;
  }, 2000);
}

function closePremortem() {
  document.getElementById('premortem-modal').style.display = 'none';
}

function recordOutcome(id) {
  const decision = state.decisions.find(d => d.id === id);
  if (!decision) return;

  // For demo, toggle between success and not recorded
  if (!decision.outcome) {
    decision.outcome = {
      success: true,
      notes: 'Outcome recorded via demo. In production, this would open a form to capture detailed learnings.'
    };
    decision.status = 'validated';
  }

  renderDecisionList();
  renderDecisionDetail(decision);
  showToast('Outcome recorded!');
}

function exportDecisions() {
  showToast('Exporting decisions to JSON...');

  setTimeout(() => {
    const data = JSON.stringify(state.decisions, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'decisions-export.json';
    a.click();

    URL.revokeObjectURL(url);
    showToast('Export complete!');
  }, 500);
}

// Utility functions
function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function getStatusBadge(status) {
  const badges = {
    pending: 'badge-warning',
    validated: 'badge-success',
    revised: 'badge-info'
  };
  return badges[status] || 'badge-neutral';
}

function getReviewStatus(dateStr) {
  const reviewDate = new Date(dateStr);
  const today = new Date();
  const diff = Math.ceil((reviewDate - today) / (1000 * 60 * 60 * 24));

  if (diff < 0) return 'Review overdue';
  if (diff === 0) return 'Review due today';
  if (diff <= 7) return `Review due in ${diff} days`;
  if (diff <= 30) return `Review due in ${Math.ceil(diff / 7)} weeks`;
  return `Review due in ${Math.ceil(diff / 30)} months`;
}

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: var(--bg-tertiary);
      color: var(--text-primary);
      padding: 12px 24px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      z-index: 1000;
      opacity: 0;
      transition: opacity 0.3s;
    `;
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.style.opacity = '1';

  setTimeout(() => {
    toast.style.opacity = '0';
  }, 2000);
}
