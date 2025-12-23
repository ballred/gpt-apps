// MeetingOps - App Logic

// Mock meeting data
const mockMeetings = [
  {
    id: 1,
    title: 'Q4 Product Planning Sync',
    date: 'Dec 22, 2024',
    time: '10:00 AM',
    duration: '45 min',
    participants: ['Sarah Chen', 'Mike Johnson', 'Alex Rivera', 'Emily Wong', 'David Park', 'Lisa Kim'],
    summary: `<p>The team discussed Q4 product priorities, focusing on three main areas: the new enterprise dashboard, API improvements, and mobile app enhancements.</p>
<p>Key discussions centered around resource allocation, with agreement to prioritize the enterprise dashboard for January launch. The team also reviewed customer feedback from the beta program, noting strong positive response to the new analytics features.</p>`,
    decisions: [
      {
        title: 'Enterprise Dashboard Launch Date',
        description: 'Confirmed January 15th as the launch date for the enterprise dashboard.',
        context: 'Based on current sprint velocity and testing timeline'
      },
      {
        title: 'Mobile App Scope Reduction',
        description: 'Decided to defer offline mode to Q1 2025 to focus on core features.',
        context: 'Team capacity constraints and customer priority feedback'
      },
      {
        title: 'API Rate Limits',
        description: 'Approved new rate limit structure: 1000 req/min for Pro, 5000 for Enterprise.',
        context: 'Analysis of usage patterns and infrastructure costs'
      }
    ],
    actions: [
      { text: 'Create detailed project plan for dashboard launch', owner: 'Sarah Chen', initials: 'SC', due: 'Dec 24', priority: 'high' },
      { text: 'Update API documentation with new rate limits', owner: 'Mike Johnson', initials: 'MJ', due: 'Dec 26', priority: 'medium' },
      { text: 'Send beta program wrap-up email to participants', owner: 'Emily Wong', initials: 'EW', due: 'Dec 23', priority: 'high' },
      { text: 'Schedule design review for mobile app v2', owner: 'Alex Rivera', initials: 'AR', due: 'Dec 27', priority: 'low' },
      { text: 'Prepare Q4 metrics report for stakeholders', owner: 'Lisa Kim', initials: 'LK', due: 'Dec 28', priority: 'medium' }
    ],
    followups: [
      {
        type: 'email',
        icon: '📧',
        recipient: 'Product Team',
        subject: 'Q4 Planning Decisions Summary',
        preview: 'Hi team, here\'s a summary of the decisions we made in today\'s planning sync. The enterprise dashboard launch is confirmed for January 15th...'
      },
      {
        type: 'slack',
        icon: '💬',
        recipient: '#product-updates',
        subject: 'Meeting Summary',
        preview: '📋 *Q4 Planning Sync Summary*\n\n✅ Enterprise dashboard: Jan 15 launch\n✅ Mobile offline: Deferred to Q1...'
      },
      {
        type: 'email',
        icon: '📧',
        recipient: 'Engineering Leads',
        subject: 'API Rate Limit Changes',
        preview: 'Team, we\'ve approved the new API rate limit structure. Please review the changes and update your systems accordingly...'
      },
      {
        type: 'slack',
        icon: '💬',
        recipient: '@david-park',
        subject: 'Action Item Follow-up',
        preview: 'Hey David, just following up on the action item from today\'s meeting. Can you share the preliminary mobile designs by Friday?'
      }
    ]
  },
  {
    id: 2,
    title: 'Weekly Engineering Standup',
    date: 'Dec 21, 2024',
    time: '9:00 AM',
    duration: '30 min',
    participants: ['Mike Johnson', 'Alex Rivera', 'David Park']
  },
  {
    id: 3,
    title: 'Customer Success Review',
    date: 'Dec 20, 2024',
    time: '2:00 PM',
    duration: '60 min',
    participants: ['Emily Wong', 'Lisa Kim', 'Sarah Chen']
  }
];

// App state
let state = {
  meetings: mockMeetings,
  selectedMeeting: mockMeetings[0],
  view: 'results'
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderMeetingList();
  renderResults(state.selectedMeeting);
});

function renderMeetingList() {
  const container = document.getElementById('meeting-list');

  container.innerHTML = state.meetings.map(meeting => `
    <div class="meeting-item ${meeting.id === state.selectedMeeting?.id ? 'active' : ''}"
         onclick="selectMeeting(${meeting.id})">
      <div class="meeting-item-title">${meeting.title}</div>
      <div class="meeting-item-meta">${meeting.date} • ${meeting.time}</div>
    </div>
  `).join('');
}

function selectMeeting(id) {
  state.selectedMeeting = state.meetings.find(m => m.id === id);
  state.view = 'results';

  document.getElementById('upload-view').style.display = 'none';
  document.getElementById('results-view').style.display = 'block';

  renderMeetingList();
  renderResults(state.selectedMeeting);
}

function showUpload() {
  state.view = 'upload';
  document.getElementById('results-view').style.display = 'none';
  document.getElementById('upload-view').style.display = 'block';
}

function processMeeting() {
  showProcessingOverlay();

  setTimeout(() => {
    hideProcessingOverlay();
    state.view = 'results';
    document.getElementById('upload-view').style.display = 'none';
    document.getElementById('results-view').style.display = 'block';
    renderResults(state.selectedMeeting);
    showToast('Meeting processed successfully!');
  }, 3000);
}

function showProcessingOverlay() {
  const overlay = document.createElement('div');
  overlay.id = 'processing-overlay';
  overlay.className = 'processing-overlay';
  overlay.innerHTML = `
    <div class="processing-content">
      <div class="processing-spinner"></div>
      <div class="processing-text">Processing meeting transcript...</div>
      <div class="processing-status" id="processing-status">Extracting key topics</div>
    </div>
  `;
  document.body.appendChild(overlay);

  // Simulate processing stages
  const stages = [
    'Extracting key topics',
    'Identifying decisions',
    'Extracting action items',
    'Generating follow-ups',
    'Finalizing summary'
  ];

  let i = 0;
  const interval = setInterval(() => {
    i++;
    if (i < stages.length) {
      document.getElementById('processing-status').textContent = stages[i];
    } else {
      clearInterval(interval);
    }
  }, 500);
}

function hideProcessingOverlay() {
  const overlay = document.getElementById('processing-overlay');
  if (overlay) overlay.remove();
}

function renderResults(meeting) {
  if (!meeting.summary) {
    document.getElementById('results-view').innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📋</div>
        <div class="empty-state-title">No meeting data</div>
        <p class="text-muted">Select a processed meeting or upload a new transcript.</p>
      </div>
    `;
    return;
  }

  document.getElementById('meeting-title').textContent = meeting.title;
  document.getElementById('summary-content').innerHTML = meeting.summary;

  // Decisions
  document.getElementById('decisions-count').textContent = meeting.decisions.length;
  document.getElementById('decisions-list').innerHTML = meeting.decisions.map(decision => `
    <div class="decision-item fade-in">
      <div class="decision-icon">✓</div>
      <div class="decision-content">
        <h4>${decision.title}</h4>
        <p>${decision.description}</p>
        <div class="decision-context">
          <span>📎 ${decision.context}</span>
        </div>
      </div>
    </div>
  `).join('');

  // Actions
  document.getElementById('actions-count').textContent = meeting.actions.length;
  document.getElementById('actions-list').innerHTML = meeting.actions.map((action, i) => `
    <div class="action-item fade-in">
      <div class="action-checkbox" onclick="toggleAction(${i})"></div>
      <div class="action-content">
        <div class="action-text">${action.text}</div>
        <div class="action-meta">
          <div class="action-owner">
            <span class="owner-avatar">${action.initials}</span>
            <span>${action.owner}</span>
          </div>
          <span>📅 Due: ${action.due}</span>
        </div>
      </div>
      <span class="action-priority priority-${action.priority}">${action.priority.toUpperCase()}</span>
    </div>
  `).join('');

  // Follow-ups
  document.getElementById('followups-grid').innerHTML = meeting.followups.map(followup => `
    <div class="followup-card fade-in">
      <div class="followup-header">
        <span class="followup-type">
          <span>${followup.icon}</span>
          <span>${followup.subject}</span>
        </span>
      </div>
      <div class="followup-recipient">To: ${followup.recipient}</div>
      <div class="followup-preview">${followup.preview}</div>
      <div class="followup-actions">
        <button class="btn btn-ghost btn-sm" onclick="editFollowup()">Edit</button>
        <button class="btn btn-primary btn-sm" onclick="sendFollowup('${followup.type}')">Send</button>
      </div>
    </div>
  `).join('');
}

function toggleAction(index) {
  const checkboxes = document.querySelectorAll('.action-checkbox');
  checkboxes[index].classList.toggle('checked');
}

function regenerate() {
  showToast('Regenerating meeting analysis...');
  setTimeout(() => {
    showToast('Analysis updated!');
  }, 1500);
}

function shareResults() {
  showToast('Generating shareable link...');
  setTimeout(() => {
    showToast('Link copied to clipboard!');
  }, 1000);
}

function sendToSlack() {
  showToast('Sending summary to Slack...');
  setTimeout(() => {
    showToast('Posted to #product-updates!');
  }, 1000);
}

function createTasks() {
  showToast('Creating Jira tickets...');
  setTimeout(() => {
    showToast('5 tickets created in PROJECT-123!');
  }, 1500);
}

function sendEmails() {
  showToast('Sending follow-up emails...');
  setTimeout(() => {
    showToast('2 emails sent successfully!');
  }, 1500);
}

function editFollowup() {
  showToast('Opening editor...');
}

function sendFollowup(type) {
  if (type === 'email') {
    showToast('Email sent!');
  } else {
    showToast('Message sent to Slack!');
  }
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
