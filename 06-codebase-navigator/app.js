// Codebase Navigator App
const mockResponses = {
  auth: `The authentication flow is handled by the <span class="file-ref">📄 src/services/AuthService.ts</span> module.

<div class="code-block">
<div class="code-header"><span>AuthService.ts</span><button class="btn btn-ghost btn-sm">Copy</button></div>
<div class="code-content"><span class="keyword">export class</span> <span class="function">AuthService</span> {
  <span class="keyword">async</span> <span class="function">authenticate</span>(credentials: Credentials): Promise&lt;User&gt; {
    <span class="comment">// Validate credentials against OAuth provider</span>
    <span class="keyword">const</span> token = <span class="keyword">await</span> <span class="keyword">this</span>.oauthClient.getToken(credentials);
    <span class="keyword">return this</span>.userService.findOrCreate(token);
  }
}</div>
</div>

The flow works as follows:
1. User submits credentials via <span class="file-ref">📄 src/components/LoginForm.tsx</span>
2. AuthService validates against OAuth provider (Google/GitHub)
3. JWT token is generated and stored in HttpOnly cookie
4. Session is maintained via <span class="file-ref">📄 src/middleware/session.ts</span>`,

  api: `The API follows a layered architecture:

**Controllers** → <span class="file-ref">📁 src/controllers/</span>
Handle HTTP requests, validation, and response formatting.

**Services** → <span class="file-ref">📁 src/services/</span>
Business logic and orchestration between data sources.

**Repositories** → <span class="file-ref">📁 src/repositories/</span>
Data access layer using TypeORM.

<div class="code-block">
<div class="code-header"><span>Example: UserController.ts</span></div>
<div class="code-content"><span class="keyword">@Controller</span>(<span class="string">'/users'</span>)
<span class="keyword">export class</span> <span class="function">UserController</span> {
  <span class="keyword">@Get</span>(<span class="string">'/:id'</span>)
  <span class="keyword">async</span> <span class="function">getUser</span>(@Param(<span class="string">'id'</span>) id: string) {
    <span class="keyword">return this</span>.userService.findById(id);
  }
}</div>
</div>`,

  tests: `Tests are organized by type:

**Unit Tests** → <span class="file-ref">📁 src/__tests__/unit/</span>
- Service and utility function tests
- Run with \`npm run test:unit\`

**Integration Tests** → <span class="file-ref">📁 src/__tests__/integration/</span>
- API endpoint tests with test database
- Run with \`npm run test:integration\`

**E2E Tests** → <span class="file-ref">📁 cypress/e2e/</span>
- Full user flow tests
- Run with \`npm run test:e2e\``
};

document.addEventListener('DOMContentLoaded', () => {
  addMessage('ai', 'Hi! I\'m connected to the <strong>frontend-app</strong> repository. Ask me anything about the codebase - I can explain architecture, find implementations, or help generate documentation.');
  document.getElementById('chat-input').addEventListener('keypress', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } });
});

function addMessage(type, content) {
  const container = document.getElementById('chat-messages');
  container.innerHTML += `
    <div class="chat-message ${type}">
      <div class="chat-avatar">${type === 'ai' ? '🤖' : '👤'}</div>
      <div class="chat-bubble">${content}</div>
    </div>
  `;
  container.scrollTop = container.scrollHeight;
}

function sendMessage() {
  const input = document.getElementById('chat-input');
  const message = input.value.trim();
  if (!message) return;
  addMessage('user', message);
  input.value = '';
  addTypingIndicator();
  setTimeout(() => {
    removeTypingIndicator();
    const response = getResponse(message.toLowerCase());
    addMessage('ai', response);
  }, 1500);
}

function askQuick(question) {
  document.getElementById('chat-input').value = question;
  sendMessage();
}

function getResponse(msg) {
  if (msg.includes('auth')) return mockResponses.auth;
  if (msg.includes('api') || msg.includes('structure')) return mockResponses.api;
  if (msg.includes('test')) return mockResponses.tests;
  return 'I can help you understand this codebase. Try asking about authentication, API structure, or where tests are located.';
}

function addTypingIndicator() {
  const container = document.getElementById('chat-messages');
  container.innerHTML += `<div class="chat-message ai" id="typing"><div class="chat-avatar">🤖</div><div class="chat-bubble"><div class="typing-indicator"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div></div></div>`;
  container.scrollTop = container.scrollHeight;
}

function removeTypingIndicator() { document.getElementById('typing')?.remove(); }

function generatePR() { showToast('Generating PR description...'); setTimeout(() => showToast('PR description copied to clipboard!'), 1500); }

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) { toast = document.createElement('div'); toast.id = 'toast'; toast.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:var(--bg-tertiary);color:var(--text-primary);padding:12px 24px;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.3);z-index:1000;opacity:0;transition:opacity 0.3s;'; document.body.appendChild(toast); }
  toast.textContent = message; toast.style.opacity = '1'; setTimeout(() => { toast.style.opacity = '0'; }, 2000);
}
