// Research Brief Factory - App Logic

// Mock brief data
const mockBrief = {
  title: 'AI Adoption Trends in Enterprise Software 2025',
  type: 'Executive Brief',
  date: 'Dec 22, 2024',
  versions: {
    ceo: {
      sections: [
        {
          icon: '📋',
          title: 'Executive Summary',
          content: `<p>The enterprise AI market is experiencing unprecedented growth, with adoption rates increasing 47% year-over-year. Organizations that successfully integrate AI are seeing average productivity gains of 23% and cost reductions of 15-20%.<span class="inline-citation" data-cite="1">1</span></p>
<p>Three key factors are driving this acceleration: improved model capabilities, reduced implementation costs, and demonstrated ROI from early adopters. However, challenges around data governance and talent acquisition remain significant barriers for 60% of enterprises.<span class="inline-citation" data-cite="2">2</span></p>`
        },
        {
          icon: '📊',
          title: 'Key Findings',
          type: 'key-points',
          points: [
            {
              title: 'Adoption Rate Acceleration',
              desc: '73% of enterprises now have AI initiatives in production, up from 52% in 2024.'
            },
            {
              title: 'ROI Clarity Improving',
              desc: 'Companies report 6-month average time to positive ROI, down from 14 months in 2023.'
            },
            {
              title: 'Integration is Key Challenge',
              desc: '68% cite legacy system integration as primary implementation barrier.'
            },
            {
              title: 'Talent Gap Persists',
              desc: 'AI/ML role openings exceed qualified candidates by 3.2x globally.'
            }
          ]
        },
        {
          icon: '📈',
          title: 'Market Statistics',
          type: 'stats',
          stats: [
            { value: '$184B', label: 'Enterprise AI Market 2025' },
            { value: '47%', label: 'YoY Growth Rate' },
            { value: '73%', label: 'Enterprise Adoption' }
          ]
        },
        {
          icon: '⚠️',
          title: 'Risks & Unknowns',
          type: 'risks',
          risks: [
            { level: 'high', text: 'Regulatory landscape remains uncertain, particularly in EU and emerging markets' },
            { level: 'medium', text: 'Model reliability and hallucination concerns in high-stakes applications' },
            { level: 'medium', text: 'Vendor consolidation may limit options and increase costs' },
            { level: 'low', text: 'Open-source alternatives may disrupt current pricing models' }
          ]
        }
      ]
    },
    product: {
      sections: [
        {
          icon: '📋',
          title: 'Product Implications',
          content: `<p>AI integration is becoming table stakes for enterprise software. Products without AI capabilities are seeing 30% lower win rates in competitive deals.<span class="inline-citation" data-cite="3">3</span></p>
<p>Key integration patterns emerging: embedded copilots (67% of implementations), automated workflows (54%), and intelligent search/retrieval (48%). Products should prioritize these capabilities in the roadmap.</p>`
        },
        {
          icon: '🎯',
          title: 'Recommended Priorities',
          type: 'key-points',
          points: [
            {
              title: 'Copilot Integration',
              desc: 'Add contextual AI assistance within existing workflows, not as separate feature.'
            },
            {
              title: 'RAG Implementation',
              desc: 'Enable AI to access and reason over customer-specific data securely.'
            },
            {
              title: 'Workflow Automation',
              desc: 'Identify high-frequency manual tasks suitable for AI automation.'
            }
          ]
        }
      ]
    },
    legal: {
      sections: [
        {
          icon: '⚖️',
          title: 'Regulatory Overview',
          content: `<p>The EU AI Act implementation timeline begins Q1 2025, with high-risk application requirements taking effect Q3 2025. US state-level legislation varies significantly, with California leading in consumer protection requirements.<span class="inline-citation" data-cite="4">4</span></p>
<p>Key compliance areas: data processing transparency, automated decision-making disclosure, and model audit trails. Recommend legal review of all customer-facing AI implementations.</p>`
        },
        {
          icon: '🔒',
          title: 'Compliance Requirements',
          type: 'risks',
          risks: [
            { level: 'high', text: 'EU AI Act: Mandatory conformity assessments for high-risk AI systems' },
            { level: 'high', text: 'GDPR intersection: Clear legal basis required for AI processing of personal data' },
            { level: 'medium', text: 'California CPRA: AI-specific disclosure requirements for automated decisions' },
            { level: 'low', text: 'Industry-specific: HIPAA and SOC2 implications for AI in healthcare/finance' }
          ]
        }
      ]
    }
  },
  citations: [
    { id: 1, title: 'McKinsey Global AI Survey 2024', source: 'mckinsey.com', date: 'Nov 2024' },
    { id: 2, title: 'Gartner Enterprise AI Adoption Report', source: 'gartner.com', date: 'Dec 2024' },
    { id: 3, title: 'Forrester Wave: AI-Powered Software', source: 'forrester.com', date: 'Oct 2024' },
    { id: 4, title: 'EU AI Act Implementation Guidelines', source: 'europa.eu', date: 'Dec 2024' },
    { id: 5, title: 'Stanford HAI AI Index 2024', source: 'hai.stanford.edu', date: 'Nov 2024' }
  ],
  sources: [
    { icon: '📊', name: 'McKinsey & Company' },
    { icon: '📈', name: 'Gartner Research' },
    { icon: '📑', name: 'Forrester' },
    { icon: '🏛️', name: 'EU Commission' },
    { icon: '🎓', name: 'Stanford HAI' }
  ]
};

// App state
let state = {
  currentView: 'input',
  currentStakeholder: 'ceo',
  brief: mockBrief
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderSources();
  setupEventListeners();
});

function setupEventListeners() {
  document.querySelectorAll('.stakeholder-tabs .tab').forEach(tab => {
    tab.addEventListener('click', () => {
      selectStakeholder(tab.dataset.stakeholder);
    });
  });
}

function renderSources() {
  const container = document.getElementById('source-list');
  container.innerHTML = state.brief.sources.map(source => `
    <div class="source-item">
      <span class="source-icon">${source.icon}</span>
      <span>${source.name}</span>
    </div>
  `).join('');
}

function generateBrief() {
  const topic = document.getElementById('topic-input').value;
  if (!topic.trim()) {
    showToast('Please enter a research topic');
    return;
  }

  // Show loading state
  const btn = document.querySelector('.input-container .btn-primary');
  btn.innerHTML = '<div class="spinner" style="width:16px;height:16px;border-width:2px;"></div> <span>Generating...</span>';
  btn.disabled = true;

  // Simulate generation
  setTimeout(() => {
    document.getElementById('input-view').style.display = 'none';
    document.getElementById('brief-view').style.display = 'block';
    renderBrief();
    renderCitations();

    btn.innerHTML = '<span>🔍</span> <span>Generate Brief</span>';
    btn.disabled = false;

    showToast('Brief generated successfully!');
  }, 2500);
}

function selectStakeholder(stakeholder) {
  state.currentStakeholder = stakeholder;

  document.querySelectorAll('.stakeholder-tabs .tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.stakeholder === stakeholder);
  });

  renderBrief();
}

function renderBrief() {
  const container = document.getElementById('brief-content');
  const version = state.brief.versions[state.currentStakeholder];

  container.innerHTML = version.sections.map(section => {
    let content = '';

    if (section.type === 'key-points') {
      content = `
        <div class="key-points">
          ${section.points.map((point, i) => `
            <div class="key-point">
              <span class="key-point-number">${i + 1}</span>
              <div class="key-point-content">
                <h4>${point.title}</h4>
                <p>${point.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (section.type === 'stats') {
      content = `
        <div class="stats-grid">
          ${section.stats.map(stat => `
            <div class="stat-card">
              <span class="stat-value">${stat.value}</span>
              <span class="stat-label">${stat.label}</span>
            </div>
          `).join('')}
        </div>
      `;
    } else if (section.type === 'risks') {
      content = `
        <div class="risk-list">
          ${section.risks.map(risk => `
            <div class="risk-item ${risk.level}">
              <span class="risk-icon">${risk.level === 'high' ? '🔴' : risk.level === 'medium' ? '🟡' : '🟢'}</span>
              <span>${risk.text}</span>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      content = `<div class="brief-section-content">${section.content}</div>`;
    }

    return `
      <div class="brief-section fade-in">
        <div class="brief-section-header">
          <span class="brief-section-icon">${section.icon}</span>
          <span class="brief-section-title">${section.title}</span>
        </div>
        ${content}
      </div>
    `;
  }).join('');

  // Add what changed section
  container.innerHTML += `
    <div class="changes-section fade-in">
      <div class="changes-title">
        <span>🔄</span>
        <span>What Changed Since Last Brief</span>
      </div>
      <div class="change-item">
        <span class="change-icon">↑</span>
        <span>Adoption rate increased from 68% to 73% (+5 points)</span>
      </div>
      <div class="change-item">
        <span class="change-icon">↑</span>
        <span>New EU AI Act implementation timeline announced</span>
      </div>
      <div class="change-item">
        <span class="change-icon">→</span>
        <span>Market size forecast revised upward by 12%</span>
      </div>
    </div>
  `;

  // Add citation click handlers
  document.querySelectorAll('.inline-citation').forEach(cite => {
    cite.addEventListener('click', () => {
      const id = cite.dataset.cite;
      highlightCitation(id);
    });
  });
}

function renderCitations() {
  const container = document.getElementById('citation-list');

  container.innerHTML = state.brief.citations.map(cite => `
    <div class="citation-item" onclick="highlightCitation(${cite.id})">
      <span class="citation-number">${cite.id}</span>
      <div>
        <span class="citation-title">${cite.title}</span>
        <span class="citation-source">${cite.source} • ${cite.date}</span>
      </div>
    </div>
  `).join('');
}

function highlightCitation(id) {
  // Flash the citation in sidebar
  const items = document.querySelectorAll('.citation-item');
  items.forEach((item, i) => {
    if (i + 1 === parseInt(id)) {
      item.style.background = 'var(--accent-light)';
      item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(() => {
        item.style.background = '';
      }, 2000);
    }
  });
}

function exportBrief() {
  showToast('Exporting brief as PDF...');

  setTimeout(() => {
    showToast('Brief exported! Check your downloads folder.');
  }, 1500);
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
