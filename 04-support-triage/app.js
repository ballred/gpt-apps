// Support Triage Autopilot - App Logic

// Mock ticket data
const mockTickets = [
  {
    id: 'TKT-1847',
    subject: 'Cannot access my account - urgent deadline',
    customer: 'Sarah Johnson',
    email: 'sarah.j@company.com',
    created: '2024-12-22T09:15:00',
    status: 'new',
    severity: 'critical',
    messages: [
      {
        author: 'Sarah Johnson',
        type: 'customer',
        time: '2024-12-22T09:15:00',
        text: `Hi, I urgently need help! I can't log into my account and I have a deadline in 2 hours.

I've tried resetting my password but I'm not receiving the email. I've checked spam folder too.

This is really urgent - please help ASAP!`
      }
    ],
    analysis: {
      intent: 'Account Access Issue',
      category: 'Authentication',
      sentiment: 'Frustrated/Urgent',
      severity: 'Critical',
      suggestedResponse: `Hi Sarah,

I understand how stressful this must be with your deadline approaching. Let me help you regain access right away.

I've just manually triggered a password reset to your email. Please check for an email from noreply@ourapp.com in the next 2 minutes.

If you still don't receive it:
1. Check if sarah.j@company.com is the correct email on your account
2. Try the alternative login with your phone number

I'm standing by to help further if needed. We'll get you back in before your deadline.

Best,
Support Team`,
      citations: [
        { title: 'Password Reset Troubleshooting', doc: 'KB-2341' },
        { title: 'Email Delivery Issues', doc: 'KB-1892' }
      ],
      actions: [
        { icon: '🔑', title: 'Reset Password', desc: 'Send manual password reset' },
        { icon: '📧', title: 'Verify Email', desc: 'Check email delivery status' },
        { icon: '⬆️', title: 'Escalate', desc: 'Send to Tier 2 support' }
      ]
    }
  },
  {
    id: 'TKT-1846',
    subject: 'Billing question about enterprise plan',
    customer: 'Michael Chen',
    email: 'm.chen@bigcorp.io',
    created: '2024-12-22T08:45:00',
    status: 'new',
    severity: 'medium',
    messages: [
      {
        author: 'Michael Chen',
        type: 'customer',
        time: '2024-12-22T08:45:00',
        text: `Hello,

We're considering upgrading to the Enterprise plan for our team of 50 users. I have a few questions:

1. Is there a volume discount for 50+ seats?
2. Can we get a custom contract length (18 months)?
3. Do you offer priority support with Enterprise?

Looking forward to your response.

Best,
Michael Chen
Head of Operations, BigCorp`
      }
    ],
    analysis: {
      intent: 'Sales Inquiry',
      category: 'Billing/Upgrade',
      sentiment: 'Interested/Professional',
      severity: 'Medium',
      suggestedResponse: `Hi Michael,

Thank you for considering our Enterprise plan for your team! I'd be happy to address your questions:

1. **Volume Discount**: Yes! For 50+ seats, we offer a 15% discount on annual plans. For 100+ seats, this increases to 25%.

2. **Custom Contract**: Absolutely. We can accommodate 18-month terms. This would also qualify you for an additional 5% discount.

3. **Priority Support**: Enterprise includes dedicated priority support with:
   - 1-hour response time SLA
   - Dedicated account manager
   - 24/7 phone support

I'd love to schedule a quick call to discuss your specific needs and provide a custom quote. Would tomorrow at 2 PM work for you?

Best regards,
Support Team`,
      citations: [
        { title: 'Enterprise Pricing Guide', doc: 'SALES-101' },
        { title: 'Volume Discount Policy', doc: 'SALES-203' }
      ],
      actions: [
        { icon: '📞', title: 'Schedule Call', desc: 'Book a sales call' },
        { icon: '📄', title: 'Generate Quote', desc: 'Create custom proposal' },
        { icon: '➡️', title: 'Route to Sales', desc: 'Transfer to sales team' }
      ]
    }
  },
  {
    id: 'TKT-1845',
    subject: 'Feature request: Dark mode',
    customer: 'Alex Rivera',
    email: 'alex@startup.co',
    created: '2024-12-22T07:30:00',
    status: 'open',
    severity: 'low',
    messages: [
      {
        author: 'Alex Rivera',
        type: 'customer',
        time: '2024-12-22T07:30:00',
        text: `Hey team,

Love the product! One thing that would make it even better - dark mode. I work late nights and the bright interface is tough on the eyes.

Is this something you're considering?

Thanks!
Alex`
      }
    ],
    analysis: {
      intent: 'Feature Request',
      category: 'Product Feedback',
      sentiment: 'Positive/Constructive',
      severity: 'Low',
      suggestedResponse: `Hi Alex,

Thanks for the kind words and great suggestion! You're not alone - dark mode is one of our most requested features.

Good news: dark mode is currently in development and we're targeting a Q1 2025 release. I've added your vote to the feature request.

In the meantime, here are a couple of workarounds:
- Browser extensions like Dark Reader work well with our app
- Our mobile app already supports system dark mode

I'll make sure you're notified when dark mode launches!

Best,
Support Team`,
      citations: [
        { title: 'Product Roadmap Q1 2025', doc: 'ROADMAP-Q1' },
        { title: 'Dark Mode Feature Request', doc: 'FR-892' }
      ],
      actions: [
        { icon: '➕', title: 'Add Vote', desc: 'Add to feature request' },
        { icon: '📬', title: 'Subscribe', desc: 'Notify on release' },
        { icon: '✅', title: 'Close', desc: 'Mark as resolved' }
      ]
    }
  },
  {
    id: 'TKT-1844',
    subject: 'Integration with Salesforce not syncing',
    customer: 'Jennifer Wong',
    email: 'jwong@enterprise.com',
    created: '2024-12-21T16:20:00',
    status: 'open',
    severity: 'high',
    messages: [
      {
        author: 'Jennifer Wong',
        type: 'customer',
        time: '2024-12-21T16:20:00',
        text: `Our Salesforce integration stopped syncing yesterday around 3 PM EST. We're on the Enterprise plan.

Error message: "Sync failed: OAuth token expired"

We've tried re-authenticating but get the same error. This is blocking our sales team.

Please advise urgently.`
      },
      {
        author: 'Support Bot',
        type: 'agent',
        time: '2024-12-21T16:25:00',
        text: `Hi Jennifer, thanks for reaching out. I can see you're experiencing a Salesforce sync issue. A support agent will be with you shortly.`
      }
    ],
    analysis: {
      intent: 'Technical Issue',
      category: 'Integration/Sync',
      sentiment: 'Concerned/Urgent',
      severity: 'High',
      suggestedResponse: `Hi Jennifer,

I apologize for the sync disruption. I've identified the issue - there was a Salesforce API change yesterday that affected OAuth token refresh.

Here's the fix:

1. Go to Settings → Integrations → Salesforce
2. Click "Disconnect"
3. Wait 30 seconds
4. Click "Connect to Salesforce" and re-authorize

This will generate a new OAuth token with the updated scope.

I've also pushed a backend fix to prevent this from happening again. Your sync should resume within 5 minutes of reconnecting.

Please let me know if you run into any issues!

Best,
Support Team`,
      citations: [
        { title: 'Salesforce OAuth Troubleshooting', doc: 'INT-445' },
        { title: 'Known Issue: SF API Update 12/21', doc: 'INC-2847' }
      ],
      actions: [
        { icon: '🔧', title: 'Run Diagnostic', desc: 'Check integration status' },
        { icon: '🔄', title: 'Force Resync', desc: 'Trigger manual sync' },
        { icon: '⬆️', title: 'Escalate', desc: 'Send to integrations team' }
      ]
    }
  },
  {
    id: 'TKT-1843',
    subject: 'How do I export my data?',
    customer: 'David Park',
    email: 'david.p@freelance.me',
    created: '2024-12-21T14:00:00',
    status: 'open',
    severity: 'low',
    messages: [
      {
        author: 'David Park',
        type: 'customer',
        time: '2024-12-21T14:00:00',
        text: `Hi,

I need to export all my project data for a client presentation. Where can I find the export option?

Thanks,
David`
      }
    ],
    analysis: {
      intent: 'How-To Question',
      category: 'Feature Usage',
      sentiment: 'Neutral',
      severity: 'Low',
      suggestedResponse: `Hi David,

Great question! Here's how to export your data:

1. Go to your Project Dashboard
2. Click the "..." menu in the top right
3. Select "Export Data"
4. Choose your format (PDF, CSV, or Excel)
5. Click "Generate Export"

Your download will be ready within a few seconds. For larger projects, you'll receive an email with a download link.

Pro tip: You can also schedule recurring exports under Settings → Data Management → Scheduled Exports.

Let me know if you need anything else!

Best,
Support Team`,
      citations: [
        { title: 'Data Export Guide', doc: 'KB-1234' },
        { title: 'Export Formats & Options', doc: 'KB-1235' }
      ],
      actions: [
        { icon: '📚', title: 'Send Guide', desc: 'Share documentation link' },
        { icon: '✅', title: 'Close', desc: 'Mark as resolved' }
      ]
    }
  }
];

// App state
let state = {
  tickets: [...mockTickets],
  selectedTicket: mockTickets[0],
  filter: 'all'
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderTicketList();
  renderTicketDetail(state.selectedTicket);
  renderAIAnalysis(state.selectedTicket);
  setupEventListeners();
});

function setupEventListeners() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setFilter(btn.dataset.filter);
    });
  });
}

function setFilter(filter) {
  state.filter = filter;

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });

  renderTicketList();
}

function renderTicketList() {
  const container = document.getElementById('ticket-list');
  let tickets = state.tickets;

  if (state.filter === 'urgent') {
    tickets = tickets.filter(t => t.severity === 'critical' || t.severity === 'high');
  } else if (state.filter === 'new') {
    tickets = tickets.filter(t => t.status === 'new');
  }

  container.innerHTML = tickets.map(ticket => `
    <div class="ticket-item ${ticket.id === state.selectedTicket?.id ? 'active' : ''} ${ticket.severity === 'critical' ? 'urgent' : ''}"
         onclick="selectTicket('${ticket.id}')">
      <div class="ticket-header">
        <span class="ticket-id">${ticket.id}</span>
        <span class="badge severity-${ticket.severity}">${ticket.severity}</span>
      </div>
      <div class="ticket-subject">${ticket.subject}</div>
      <div class="ticket-meta">
        <span>${ticket.customer}</span>
        <span>•</span>
        <span>${formatTime(ticket.created)}</span>
      </div>
    </div>
  `).join('');

  document.getElementById('queue-count').textContent = tickets.length;
}

function selectTicket(id) {
  state.selectedTicket = state.tickets.find(t => t.id === id);
  renderTicketList();
  renderTicketDetail(state.selectedTicket);
  renderAIAnalysis(state.selectedTicket);
}

function renderTicketDetail(ticket) {
  const container = document.getElementById('ticket-detail');

  container.innerHTML = `
    <div class="detail-header">
      <div class="detail-header-top">
        <div>
          <h2 class="detail-title">${ticket.subject}</h2>
          <div class="detail-meta">
            <span class="detail-meta-item">
              <span>🎫</span>
              <span>${ticket.id}</span>
            </span>
            <span class="detail-meta-item">
              <span>👤</span>
              <span>${ticket.customer}</span>
            </span>
            <span class="detail-meta-item">
              <span>📧</span>
              <span>${ticket.email}</span>
            </span>
          </div>
        </div>
        <span class="badge severity-${ticket.severity}">${ticket.severity}</span>
      </div>
    </div>

    <div class="detail-body">
      <div class="message-thread">
        ${ticket.messages.map(msg => `
          <div class="message ${msg.type}">
            <div class="message-avatar">${msg.type === 'customer' ? '👤' : '🤖'}</div>
            <div class="message-content">
              <div class="message-header">
                <span class="message-author">${msg.author}</span>
                <span class="message-time">${formatTime(msg.time)}</span>
              </div>
              <div class="message-text">${escapeHtml(msg.text)}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="detail-footer">
      <button class="btn btn-secondary" onclick="addInternalNote()">Add Note</button>
      <button class="btn btn-primary" onclick="useAIResponse()">Use AI Response</button>
    </div>
  `;
}

function renderAIAnalysis(ticket) {
  const container = document.getElementById('ai-content');
  const analysis = ticket.analysis;

  container.innerHTML = `
    <div class="ai-section fade-in">
      <div class="ai-section-title">Classification</div>
      <div class="classification-grid">
        <div class="classification-item">
          <span class="classification-label">Intent</span>
          <span class="classification-value">${analysis.intent}</span>
        </div>
        <div class="classification-item">
          <span class="classification-label">Category</span>
          <span class="classification-value">${analysis.category}</span>
        </div>
        <div class="classification-item">
          <span class="classification-label">Sentiment</span>
          <span class="classification-value">${analysis.sentiment}</span>
        </div>
        <div class="classification-item">
          <span class="classification-label">Severity</span>
          <span class="classification-value">${analysis.severity}</span>
        </div>
      </div>
    </div>

    <div class="ai-section fade-in">
      <div class="ai-section-title">Suggested Response</div>
      <div class="suggested-response">${escapeHtml(analysis.suggestedResponse)}</div>
      <div style="margin-top: var(--space-sm); display: flex; gap: var(--space-sm);">
        <button class="btn btn-primary btn-sm" onclick="useAIResponse()">Use Response</button>
        <button class="btn btn-ghost btn-sm" onclick="editResponse()">Edit First</button>
        <button class="copy-btn" onclick="copyResponse()">📋 Copy</button>
      </div>
    </div>

    <div class="ai-section fade-in">
      <div class="ai-section-title">Related Documentation</div>
      <div class="citations">
        ${analysis.citations.map(c => `
          <div class="citation">
            <span class="citation-icon">📄</span>
            <span>${c.title}</span>
            <span class="text-muted">${c.doc}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="ai-section fade-in">
      <div class="ai-section-title">Quick Actions</div>
      <div class="ai-actions">
        ${analysis.actions.map(a => `
          <div class="action-btn" onclick="executeAction('${a.title}')">
            <div class="action-btn-content">
              <span class="action-btn-icon">${a.icon}</span>
              <div class="action-btn-text">
                <span class="action-btn-title">${a.title}</span>
                <span class="action-btn-desc">${a.desc}</span>
              </div>
            </div>
            <span>→</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function useAIResponse() {
  showToast('Response applied! Ready to send.');

  // Simulate adding response to thread
  const response = state.selectedTicket.analysis.suggestedResponse;
  state.selectedTicket.messages.push({
    author: 'Support Agent (via AI)',
    type: 'agent',
    time: new Date().toISOString(),
    text: response
  });

  renderTicketDetail(state.selectedTicket);
}

function editResponse() {
  showToast('Opening response editor...');
}

function copyResponse() {
  const response = state.selectedTicket.analysis.suggestedResponse;
  navigator.clipboard.writeText(response).then(() => {
    showToast('Response copied to clipboard!');
  });
}

function executeAction(action) {
  showToast(`Executing: ${action}...`);

  setTimeout(() => {
    showToast(`${action} completed!`);
  }, 1000);
}

function addInternalNote() {
  showToast('Opening internal notes...');
}

function reanalyze() {
  const content = document.getElementById('ai-content');
  content.innerHTML = `
    <div class="empty-state">
      <div class="spinner"></div>
      <p style="margin-top: var(--space-md);">Reanalyzing ticket...</p>
    </div>
  `;

  setTimeout(() => {
    renderAIAnalysis(state.selectedTicket);
    showToast('Analysis updated!');
  }, 1500);
}

function refreshQueue() {
  showToast('Refreshing ticket queue...');

  setTimeout(() => {
    renderTicketList();
    showToast('Queue refreshed!');
  }, 500);
}

function autoTriageAll() {
  showToast('Auto-triaging all tickets...');

  setTimeout(() => {
    showToast('All tickets triaged! 5 responses ready.');
  }, 2000);
}

// Utility functions
function formatTime(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = (now - date) / 1000 / 60; // minutes

  if (diff < 60) return `${Math.round(diff)}m ago`;
  if (diff < 1440) return `${Math.round(diff / 60)}h ago`;
  return date.toLocaleDateString();
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML.replace(/\n/g, '<br>');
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
