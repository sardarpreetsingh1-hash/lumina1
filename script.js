/* ============================================
   LUMINA — Core JavaScript
   ============================================ */

// ─── Scroll-based Nav ───
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ─── Mobile Nav Toggle ───
function toggleMobileNav() {
  document.getElementById('navLinks').classList.toggle('open');
  document.getElementById('navAuth').classList.toggle('open');
}

// Close mobile nav on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
    document.getElementById('navAuth').classList.remove('open');
  });
});

// ─── Reveal on Scroll (IntersectionObserver) ───
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// ─── Auth Modals ───
function openModal(type) {
  closeModals();
  if (type === 'signin') document.getElementById('signinModal').classList.add('open');
  else document.getElementById('signupModal').classList.add('open');
}

function closeModals() {
  document.getElementById('signinModal').classList.remove('open');
  document.getElementById('signupModal').classList.remove('open');
}

function switchModal(type) {
  closeModals();
  setTimeout(() => openModal(type), 150);
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModals();
  });
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModals();
});

// ─── Auth Handlers (Firebase-ready stubs) ───
function handleGoogleAuth() {
  // Firebase Google sign-in integration point
  // import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
  simulateLogin('Google User');
}

function handleEmailAuth(event, type) {
  event.preventDefault();
  const email = type === 'signin'
    ? document.getElementById('signin-email').value
    : document.getElementById('signup-email').value;
  const name = email.split('@')[0];
  simulateLogin(name);
}

function simulateLogin(name) {
  closeModals();
  const avatar = document.getElementById('userAvatar');
  avatar.textContent = name.charAt(0).toUpperCase();
  avatar.classList.add('visible');
  document.getElementById('btnSignIn').style.display = 'none';
  document.getElementById('btnSignUp').style.display = 'none';
}

function handleAvatarClick() {
  // Future: open profile dropdown
  if (confirm('Sign out?')) {
    document.getElementById('userAvatar').classList.remove('visible');
    document.getElementById('btnSignIn').style.display = '';
    document.getElementById('btnSignUp').style.display = '';
  }
}

// ─── AI Chatbot ───
function toggleChat() {
  const win = document.getElementById('chatWindow');
  const btn = document.getElementById('chatToggle');
  win.classList.toggle('open');
  btn.classList.toggle('open');
}

function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;

  addChatMessage(msg, 'user');
  input.value = '';

  // Simulate typing delay
  setTimeout(() => {
    const reply = generateBotReply(msg);
    addChatMessage(reply, 'bot');
  }, 600);
}

function addChatMessage(text, sender) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `chat-msg ${sender}`;
  div.textContent = text;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function generateBotReply(msg) {
  const lower = msg.toLowerCase();

  if (lower.includes('project') || lower.includes('work'))
    return "I've built projects like Neon Dashboard, EcoTrack, and Prism UI Kit. Each focuses on clean design with modern web technologies. Check out the Projects section above! 🚀";

  if (lower.includes('skill') || lower.includes('tech') || lower.includes('stack'))
    return "My core skills include HTML, CSS, JavaScript, Firebase, and AI Tools. I'm always learning new frameworks and design techniques! ⚡";

  if (lower.includes('contact') || lower.includes('hire') || lower.includes('email'))
    return "You can reach me through the contact form below, or connect with me on GitHub, Twitter, or LinkedIn. I'd love to chat! 💬";

  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey'))
    return "Hey there! 👋 Welcome to Lumina. Feel free to ask me about my projects, skills, or how to get in touch!";

  if (lower.includes('who') || lower.includes('about') || lower.includes('you'))
    return "I'm Lumina AI, your friendly portfolio assistant ✨ I can tell you about the developer's projects, skills, and background. What would you like to know?";

  if (lower.includes('firebase') || lower.includes('database'))
    return "This portfolio is Firebase-ready! Authentication and Firestore can be integrated for user accounts and dynamic content. 🔥";

  if (lower.includes('design') || lower.includes('ui') || lower.includes('ux'))
    return "The design philosophy here is futuristic minimalism — dark themes, soft glow effects, and generous spacing. Every detail is intentional. 🎨";

  return "Great question! I'm a simple AI for now, but I can tell you about projects, skills, or how to get in contact. What interests you? ✨";
}

// ─── Contact Form ───
function handleContactSubmit(event) {
  event.preventDefault();
  const btn = document.getElementById('contact-submit');
  btn.textContent = 'Sent ✓';
  btn.style.background = 'linear-gradient(135deg, var(--accent-green), var(--accent-cyan))';

  // Firebase Firestore integration point
  // import { getFirestore, collection, addDoc } from "firebase/firestore";

  setTimeout(() => {
    btn.textContent = 'Send Message →';
    btn.style.background = '';
    event.target.reset();
  }, 2500);
}
