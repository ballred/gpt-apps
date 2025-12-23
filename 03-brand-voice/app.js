// Brand Voice Studio - App Logic

// Voice profiles with transformation rules
const voiceProfiles = {
  professional: {
    name: 'Professional',
    icon: '💼',
    guidelines: [
      'Clear and authoritative tone',
      'Avoid casual language and slang',
      'Use active voice',
      'Lead with value proposition'
    ],
    transforms: {
      'excited': 'pleased',
      'really great': 'exceptional',
      'amazing': 'impressive',
      'things': 'tasks',
      "you'll love it": 'you will find it valuable',
      'get started': 'begin'
    }
  },
  friendly: {
    name: 'Friendly',
    icon: '😊',
    guidelines: [
      'Warm and conversational tone',
      'Use contractions naturally',
      'Show enthusiasm appropriately',
      'Connect personally with reader'
    ],
    transforms: {
      'announce': 'share',
      'exceptional': 'awesome',
      'utilize': 'use',
      'commence': 'start',
      'regarding': 'about'
    }
  },
  technical: {
    name: 'Technical',
    icon: '⚙️',
    guidelines: [
      'Precise and detailed language',
      'Include specifications when relevant',
      'Use industry terminology',
      'Focus on functionality'
    ],
    transforms: {
      'really great': 'high-performance',
      'amazing': 'robust',
      'help you do things faster': 'optimize your workflow efficiency',
      'new product': 'latest release'
    }
  }
};

// Mock transformed outputs
const mockOutputs = {
  professional: {
    email: `We are pleased to announce the launch of our latest product innovation.

This solution delivers exceptional value through its comprehensive feature set, designed to optimize your workflow and enhance productivity.

Key capabilities include:
• Streamlined task management
• Enhanced collaboration tools
• Advanced analytics dashboard

Take the next step in transforming your operations. Begin your journey today.`,

    landing: `Introducing Our Latest Innovation

Transform the way you work with a solution built for modern professionals.

Our new product combines powerful features with intuitive design, enabling you to accomplish more in less time.

✓ Proven results
✓ Enterprise-ready
✓ Dedicated support

Start Your Free Trial →`,

    social: `Introducing our newest solution for modern professionals.

Built to optimize your workflow and deliver measurable results.

Learn more and start your free trial today. →`
  },

  friendly: {
    email: `Hey there! 👋

We've got some exciting news to share — our brand new product just launched, and we can't wait for you to try it!

Here's why you're going to love it:
• It makes your daily tasks a breeze
• You'll save tons of time
• It's super easy to get started

Ready to see what all the buzz is about? Jump in and give it a spin!

Can't wait to hear what you think! 🎉`,

    landing: `Something Awesome Just Dropped! 🚀

We've been working hard on something special, and it's finally here!

Our new product is designed to make your life easier (and maybe even a little more fun). Whether you're tackling big projects or daily to-dos, we've got you covered.

Why you'll love it:
→ Simple and intuitive
→ Saves you real time
→ Looks pretty great too

Try It Free — No Strings Attached!`,

    social: `🎉 Big news! We just launched something amazing.

It's going to change how you work (in the best way possible).

Curious? Check it out → [link]`
  },

  technical: {
    email: `Product Release Notification: Version 2.0

We are releasing our latest software update, featuring significant performance improvements and new functionality.

Technical Specifications:
• 40% faster processing via optimized algorithms
• RESTful API with comprehensive documentation
• OAuth 2.0 authentication support
• 99.9% uptime SLA

System Requirements:
- Node.js 18+ or Python 3.10+
- 4GB RAM minimum
- PostgreSQL 14+ or MongoDB 6+

Access the documentation and begin integration at docs.example.com.`,

    landing: `Product 2.0: Enterprise-Grade Performance

Engineered for reliability. Built for scale.

Core Capabilities:
• High-throughput data processing (10K+ req/sec)
• Distributed architecture with automatic failover
• End-to-end encryption (AES-256)
• Comprehensive API coverage

Integration Options:
REST API | GraphQL | Webhooks | SDK

View Technical Documentation →`,

    social: `v2.0 is live. Key updates:
→ 40% performance improvement
→ New API endpoints
→ Enhanced security features

Full changelog: [link]`
  }
};

// App state
let state = {
  voice: 'professional',
  channel: 'email',
  isProcessing: false
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
});

function setupEventListeners() {
  // Voice selection from sidebar
  document.querySelectorAll('.sidebar-item[data-voice]').forEach(item => {
    item.addEventListener('click', () => {
      selectVoice(item.dataset.voice);
    });
  });

  // Voice select dropdown
  document.getElementById('voice-select').addEventListener('change', (e) => {
    selectVoice(e.target.value);
  });

  // Channel tabs
  document.querySelectorAll('.channel-tabs .tab').forEach(tab => {
    tab.addEventListener('click', () => {
      selectChannel(tab.dataset.channel);
    });
  });
}

function selectVoice(voice) {
  state.voice = voice;

  // Update sidebar
  document.querySelectorAll('.sidebar-item[data-voice]').forEach(item => {
    item.classList.toggle('active', item.dataset.voice === voice);
  });

  // Update dropdown
  document.getElementById('voice-select').value = voice;
}

function selectChannel(channel) {
  state.channel = channel;

  document.querySelectorAll('.channel-tabs .tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.channel === channel);
  });
}

function clearInput() {
  document.getElementById('input-text').value = '';
}

function transformText() {
  if (state.isProcessing) return;

  const input = document.getElementById('input-text').value.trim();
  if (!input) {
    showToast('Please enter some text to transform');
    return;
  }

  state.isProcessing = true;
  updateTransformButton(true);

  // Simulate processing delay
  setTimeout(() => {
    const output = mockOutputs[state.voice][state.channel];
    displayOutput(output);
    showVariants();

    state.isProcessing = false;
    updateTransformButton(false);
  }, 1500);
}

function updateTransformButton(processing) {
  const icon = document.getElementById('transform-icon');
  const text = document.getElementById('transform-text');

  if (processing) {
    icon.innerHTML = '<div class="spinner" style="width:16px;height:16px;border-width:2px;"></div>';
    text.textContent = 'Transforming...';
  } else {
    icon.textContent = '✨';
    text.textContent = 'Transform';
  }
}

function displayOutput(text) {
  const container = document.getElementById('output-container');
  const profile = voiceProfiles[state.voice];

  container.innerHTML = `
    <div class="output-text fade-in">${escapeHtml(text)}</div>
    <div class="guidelines-panel fade-in">
      <div class="guidelines-header" style="font-weight:500;margin-bottom:8px;">
        ${profile.icon} ${profile.name} Guidelines Applied:
      </div>
      ${profile.guidelines.map(g => `
        <div class="guidelines-item">
          <span class="guidelines-check">✓</span>
          <span>${g}</span>
        </div>
      `).join('')}
    </div>
  `;
}

function showVariants() {
  const section = document.getElementById('variants-section');
  const grid = document.getElementById('variants-grid');

  const channels = ['email', 'landing', 'social'];
  const channelNames = {
    email: { name: 'Email', icon: '📧' },
    landing: { name: 'Landing Page', icon: '🌐' },
    social: { name: 'Social Media', icon: '📱' }
  };

  grid.innerHTML = channels.map(channel => {
    const preview = mockOutputs[state.voice][channel].substring(0, 150) + '...';
    const isActive = channel === state.channel;

    return `
      <div class="variant-card ${isActive ? 'active' : ''}" onclick="selectChannel('${channel}'); transformText();">
        <div class="variant-header">
          <span class="variant-title">
            <span>${channelNames[channel].icon}</span>
            <span>${channelNames[channel].name}</span>
          </span>
          <button class="copy-btn" onclick="event.stopPropagation(); copyVariant('${channel}')">📋</button>
        </div>
        <div class="variant-content">${escapeHtml(preview)}</div>
      </div>
    `;
  }).join('');

  section.style.display = 'block';
}

function generateAllVariants() {
  showToast('Generating all channel variants...');

  setTimeout(() => {
    showVariants();
    showToast('All variants generated!');
  }, 1000);
}

function copyOutput() {
  const outputText = document.querySelector('.output-text');
  if (!outputText) return;

  navigator.clipboard.writeText(outputText.textContent).then(() => {
    const icon = document.getElementById('copy-icon');
    const text = document.getElementById('copy-text');

    icon.textContent = '✓';
    text.textContent = 'Copied!';

    setTimeout(() => {
      icon.textContent = '📋';
      text.textContent = 'Copy';
    }, 2000);
  });
}

function copyVariant(channel) {
  const text = mockOutputs[state.voice][channel];
  navigator.clipboard.writeText(text).then(() => {
    showToast('Copied to clipboard!');
  });
}

function showSettings() {
  showToast('Settings panel coming soon');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML.replace(/\n/g, '<br>');
}

function showToast(message) {
  // Create toast if it doesn't exist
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
