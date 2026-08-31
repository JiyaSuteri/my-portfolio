/**
 * JIYA SUTERI — PORTFOLIO JAVASCRIPT
 * Vanilla ES6+ implementation with zero external dependencies.
 * Theme: Cool Modern Light Minimalist Technical Editorial
 */

document.addEventListener('DOMContentLoaded', () => {
  initAmbientCanvas();
  initCursorGlow();
  initScrollProgressAndSpy();
  initMobileNavigation();
  initHeroTerminal();
  initSkillsFilter();
  initBackToTop();
  updateLiveClock();
  setInterval(updateLiveClock, 1000);
});

/* ==========================================================================
   01. AMBIENT BACKGROUND CANVAS (SUBTLE CONSTELLATION MESH - COOL LIGHT)
   ========================================================================== */
function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;

  // Check prefers-reduced-motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const particleCount = window.innerWidth < 768 ? 20 : 40;
  const maxDistance = 120;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = (Math.random() - 0.5) * 0.35;
      this.radius = Math.random() * 1.5 + 0.8;
      this.alpha = Math.random() * 0.3 + 0.15;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(22, 119, 255, ${this.alpha * 0.45})`;
      ctx.fill();
    }
  }

  // Populate particles
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  let animationFrameId;
  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const opacity = (1 - dist / maxDistance) * 0.08;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(22, 119, 255, ${opacity})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }

    // Update & draw particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    animationFrameId = requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   02. CURSOR GLOW EFFECT
   ========================================================================== */
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });

  function renderGlow() {
    currentX += (mouseX - currentX) * 0.12;
    currentY += (mouseY - currentY) * 0.12;
    glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(renderGlow);
  }
  renderGlow();
}

/* ==========================================================================
   03. SCROLL PROGRESS & ACTIVE SCROLL-SPY
   ========================================================================== */
function initScrollProgressAndSpy() {
  const progressBar = document.getElementById('scrollProgressBar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // 1. Scroll Progress Bar
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) {
      progressBar.style.width = `${scrollPercent}%`;
    }

    // 2. Active Section Spy
    let currentSectionId = '';
    const scrollPosition = scrollTop + 200;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
}

/* ==========================================================================
   04. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileNavigation() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!hamburgerBtn || !mobileDrawer) return;

  function toggleDrawer() {
    const isOpen = mobileDrawer.classList.contains('open');
    if (isOpen) {
      mobileDrawer.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    } else {
      mobileDrawer.classList.add('open');
      hamburgerBtn.setAttribute('aria-expanded', 'true');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  hamburgerBtn.addEventListener('click', toggleDrawer);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileDrawer.classList.contains('open')) {
        toggleDrawer();
      }
    });
  });
}

/* ==========================================================================
   05. HERO TERMINAL SIMULATOR & INTERACTIVE CLI
   ========================================================================== */
function initHeroTerminal() {
  const cliInput = document.getElementById('cliInput');
  const terminalLines = document.getElementById('terminalLines');
  const terminalTabs = document.querySelectorAll('.terminal-tab');
  if (!cliInput || !terminalLines) return;

  // Command handlers with verified details
  const commands = {
    help: () => `
      <div class="t-line t-response">
        <strong>Available Commands:</strong><br>
        • <span class="t-cyan">whoami</span> — Identity, program &amp; university details<br>
        • <span class="t-cyan">current_focus</span> — Programming &amp; development focus areas<br>
        • <span class="t-cyan">projects</span> — Summary of featured technical projects<br>
        • <span class="t-cyan">skills</span> — Categorized technical capabilities &amp; tools<br>
        • <span class="t-cyan">education</span> — Academic milestones, CGPA &amp; achievements<br>
        • <span class="t-cyan">resume</span> — Open full interactive resume &amp; download<br>
        • <span class="t-cyan">contact</span> — Get direct contact &amp; connection info<br>
        • <span class="t-cyan">clear</span> — Clear terminal output
      </div>
    `,
    whoami: () => `
      <div class="t-line t-response">
        <strong>Jiya Suteri</strong><br>
        Second-Year B.Tech Computer Science Engineering (AI &amp; ML)<br>
        Lovely Professional University, Phagwara, Punjab (2025–2029)
      </div>
    `,
    current_focus: () => `
      <div class="t-line t-response t-highlight">
        Current Focus: C++ • DSA • Modern Web / Mobile • IoT • AI/ML Fundamentals
      </div>
    `,
    building: () => commands.projects(),
    projects: () => `
      <div class="t-line t-response">
        <strong>Featured Projects:</strong><br>
        1. <span class="t-cyan">ANNADATA</span> — Crop Disease Detection App (React Native, Expo, API Integration)<br>
        2. <span class="t-cyan">Smart Pipeline Leak Localizer</span> — Flow differential IoT cutoff (ESP32, Sensors, Relay)<br>
        3. <span class="t-cyan">E-Commerce Management System</span> — C++ OOP ordering &amp; inventory state machine<br>
        4. <span class="t-cyan">Community Project</span> — Cybersecurity awareness &amp; digital safety education
      </div>
    `,
    skills: () => `
      <div class="t-line t-response">
        <strong>Languages:</strong> C, C++, Python<br>
        <strong>Web:</strong> HTML, CSS, JavaScript<br>
        <strong>Databases:</strong> PostgreSQL, DBMS<br>
        <strong>Tools/Platforms:</strong> VS Code, Git, GitHub, Cisco Packet Tracer<br>
        <strong>Development:</strong> React Native, Expo, API Integration<br>
        <strong>Hardware:</strong> ESP32, Sensors, Embedded Systems
      </div>
    `,
    education: () => `
      <div class="t-line t-response">
        <strong>Lovely Professional University (2025–2029):</strong><br>
        • B.Tech CSE (AI and ML) — Cumulative CGPA: <span class="t-cyan">8.76</span> (Sem 1: 8.53 | Sem 2: 8.92)<br>
        <strong>Certificates:</strong> Building with AI (Saylor Academy), Introduction to AI (Infosys)<br>
        <strong>Achievement:</strong> Smart India Hackathon (SIH) Participant
      </div>
    `,
    resume: () => {
      openResumeModal();
      return `<div class="t-line t-response t-green">Opening official resume modal...</div>`;
    },
    contact: () => `
      <div class="t-line t-response">
        Connect &amp; Collaborate:<br>
        • Email: <a href="mailto:jiya74750@gmail.com" class="t-cyan">jiya74750@gmail.com</a><br>
        • GitHub: <a href="https://github.com/JiyaSuteri" target="_blank" rel="noopener noreferrer" class="t-cyan">github.com/JiyaSuteri</a><br>
        • LinkedIn: <a href="https://www.linkedin.com/in/jiya-suteri" target="_blank" rel="noopener noreferrer" class="t-cyan">linkedin.com/in/jiya-suteri</a>
      </div>
    `,
    clear: () => {
      terminalLines.innerHTML = '';
      return '';
    }
  };

  cliInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const inputVal = cliInput.value.trim().toLowerCase();
      if (!inputVal) return;

      // Add input line
      const inputRow = document.createElement('div');
      inputRow.className = 't-line';
      inputRow.innerHTML = `<span class="t-prompt">jiyaa@dev:~$</span> <span class="t-cmd">${escapeHtml(cliInput.value.trim())}</span>`;
      terminalLines.appendChild(inputRow);

      // Execute command or error
      if (commands[inputVal]) {
        const output = commands[inputVal]();
        if (output) {
          const respContainer = document.createElement('div');
          respContainer.innerHTML = output;
          terminalLines.appendChild(respContainer);
        }
      } else {
        const errorRow = document.createElement('div');
        errorRow.className = 't-line t-response';
        errorRow.style.color = '#DC2626';
        errorRow.innerHTML = `command not found: "${escapeHtml(inputVal)}". Type <span class="t-cyan">help</span> to view available commands.`;
        terminalLines.appendChild(errorRow);
      }

      cliInput.value = '';
      terminalLines.scrollTop = terminalLines.scrollHeight;
    }
  });

  // Tab switching in terminal
  terminalTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      terminalTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const tabType = tab.getAttribute('data-tab');
      if (tabType === 'config') {
        terminalLines.innerHTML = `
          <div class="t-line"><span class="t-prompt"># Environment Configuration (.env)</span></div>
          <div class="t-line t-response">
            DEVELOPER="Jiya Suteri"<br>
            INSTITUTION="Lovely Professional University"<br>
            DEGREE="B.Tech Computer Science Engineering"<br>
            SPECIALIZATION="Artificial Intelligence &amp; Machine Learning"<br>
            STANDING="Second-Year B.Tech Student (2025–2029)"<br>
            LOCATION="Punjab, India"<br>
            EMAIL="jiya74750@gmail.com"<br>
            GITHUB="https://github.com/JiyaSuteri"<br>
            LINKEDIN="https://www.linkedin.com/in/jiya-suteri"
          </div>
        `;
      } else if (tabType === 'stats') {
        terminalLines.innerHTML = `
          <div class="t-line"><span class="t-prompt"># Academic &amp; Project Stats (stats.json)</span></div>
          <div class="t-line t-response">
            {<br>
            &nbsp;&nbsp;"cumulative_cgpa": 8.76,<br>
            &nbsp;&nbsp;"sem1_tgpa": 8.53,<br>
            &nbsp;&nbsp;"sem2_tgpa": 8.92,<br>
            &nbsp;&nbsp;"class12_pcm": "70%",<br>
            &nbsp;&nbsp;"class10_aggregate": "85%",<br>
            &nbsp;&nbsp;"certifications": ["Saylor Academy", "Infosys"],<br>
            &nbsp;&nbsp;"hackathons": ["Smart India Hackathon (SIH)"],<br>
            &nbsp;&nbsp;"leak_detection_latency": "1.1-1.3s",<br>
            &nbsp;&nbsp;"pump_shutoff_latency": "1.7-1.9s"<br>
            }
          </div>
        `;
      } else {
        // Reset to default live terminal lines
        terminalLines.innerHTML = `
          <div class="t-line"><span class="t-prompt">jiyaa@dev:~$</span> <span class="t-cmd">whoami</span></div>
          <div class="t-line t-response">Jiya Suteri • Second-Year B.Tech CSE (AI &amp; ML) @ Lovely Professional University</div>
          
          <div class="t-line"><span class="t-prompt">jiyaa@dev:~$</span> <span class="t-cmd">current_focus</span></div>
          <div class="t-line t-response t-highlight">C++ • DSA • Modern Web • IoT / Embedded • AI/ML Fundamentals</div>
          
          <div class="t-line"><span class="t-prompt">jiyaa@dev:~$</span> <span class="t-cmd">building</span></div>
          <div class="t-line t-response t-projects">
            <div><span class="t-cyan">01</span> ANNADATA <span class="t-dim">(Mobile Crop Disease Detection App)</span></div>
            <div><span class="t-cyan">02</span> Smart Pipeline Leak Localizer <span class="t-dim">(ESP32 IoT &amp; Sensors)</span></div>
            <div><span class="t-cyan">03</span> Community Project <span class="t-dim">(Cybersecurity Awareness Outreach)</span></div>
          </div>

          <div class="t-line"><span class="t-prompt">jiyaa@dev:~$</span> <span class="t-cmd">echo $MISSION</span></div>
          <div class="t-line t-response t-green">"Build ideas into practical, reliable, and meaningful technology."</div>
        `;
      }
    });
  });
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function updateLiveClock() {
  const timeEl = document.getElementById('terminalTime');
  if (!timeEl) return;
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour12: false });
  timeEl.textContent = `${timeStr} IST`;
}

/* ==========================================================================
   06. SKILLS CATEGORY FILTER
   ========================================================================== */
function initSkillsFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   07. INTERACTIVE PROJECT & ARCHITECTURE MODALS
   ========================================================================== */
const projectModalData = {
  annadata: {
    category: 'Mobile Development • AI/ML • Agriculture',
    tag: 'ANNADATA Architecture',
    title: 'ANNADATA — Crop Disease Detection Architecture',
    html: `
      <div class="modal-deepdive">
        <p><strong>Overview:</strong> ANNADATA is built with React Native and Expo to provide farmers with a fast, intuitive mobile utility for early detection of crop leaf infections through image-based analysis and integrated API communication.</p>
        
        <h4 style="margin: 1.25rem 0 0.5rem; color: #1D4ED8;">1. Data &amp; Diagnosis Flow</h4>
        <div style="background: #F1F5F9; border: 1px solid #E2E8F0; padding: 1rem; border-radius: var(--radius-sm); font-family: var(--font-mono); font-size: 0.825rem; line-height: 1.6; color: #1E293B;">
          [Camera / Gallery UI] &rarr; [Leaf Image Normalization] &rarr; [API Communication] &rarr; [Symptom Classification &amp; Confidence Rating] &rarr; [Remediation Advisory]
        </div>

        <h4 style="margin: 1.25rem 0 0.5rem; color: #1D4ED8;">2. Technical Implementation</h4>
        <ul style="padding-left: 1.25rem; font-size: 0.9rem; color: #4B5563; line-height: 1.6;">
          <li><strong>Cross-Platform Mobile:</strong> Developed in React Native &amp; Expo for rapid cross-platform mobile execution.</li>
          <li><strong>API Communication:</strong> Integrated seamless asynchronous API request pipelines to process leaf image data and retrieve diagnosis.</li>
          <li><strong>Practical Advisory:</strong> Returns treatment options and agricultural preventative measures alongside diagnosis.</li>
        </ul>
      </div>
    `
  },
  pipeline: {
    category: 'IoT • Embedded Systems • Automation',
    tag: 'ESP32 Hardware Pipeline',
    title: 'Smart Pipeline Leak Localizer — System &amp; Schematics',
    html: `
      <div class="modal-deepdive">
        <p><strong>System Overview:</strong> An automated fluid monitoring solution utilizing an ESP32 microcontroller, differential flow sensors, and emergency relay cutoffs to prevent water wastage and pipeline damage.</p>
        
        <h4 style="margin: 1.25rem 0 0.5rem; color: #047857;">1. Verified Test Benchmarks</h4>
        <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
          <div style="background: #F0FDF4; border: 1px solid #BBF7D0; padding: 0.75rem 1rem; border-radius: var(--radius-sm); flex: 1;">
            <span style="font-family: var(--font-mono); font-size: 1.15rem; font-weight: 700; color: #047857;">1.1 &ndash; 1.3 s</span><br>
            <small style="color: #4B5563;">Anomaly Detection Latency</small>
          </div>
          <div style="background: #F0FDF4; border: 1px solid #BBF7D0; padding: 0.75rem 1rem; border-radius: var(--radius-sm); flex: 1;">
            <span style="font-family: var(--font-mono); font-size: 1.15rem; font-weight: 700; color: #047857;">1.7 &ndash; 1.9 s</span><br>
            <small style="color: #4B5563;">Full Pump Shutoff Cutoff</small>
          </div>
        </div>

        <h4 style="margin: 1.25rem 0 0.5rem; color: #1D4ED8;">2. Hardware Components</h4>
        <ul style="padding-left: 1.25rem; font-size: 0.9rem; color: #4B5563; line-height: 1.6;">
          <li><strong>ESP32 SoC:</strong> Core controller executing pulse interrupt counting and threshold logic.</li>
          <li><strong>YF-S201 Flow Sensors:</strong> Hall-effect turbine pulse meters at discrete distribution stages.</li>
          <li><strong>5V Relay Module:</strong> Isolates pump power supply instantly upon leak detection.</li>
          <li><strong>OLED SSD1306 &amp; DS3231 RTC:</strong> I2C visual telemetry, live flow metrics, and real-time timestamping.</li>
          <li><strong>MicroSD Module:</strong> Local datalogging for differential flow audit trails.</li>
        </ul>
      </div>
    `
  },
  ecommerce: {
    category: 'C++ • OOP • Console Architecture',
    tag: 'C++ OOP Design',
    title: 'E-Commerce Order Management — Class &amp; State Model',
    html: `
      <div class="modal-deepdive">
        <p><strong>Architecture Overview:</strong> A modular C++ application showcasing clean Object-Oriented Programming (OOP) paradigms, robust encapsulation, and deterministic order state transitions.</p>

        <h4 style="margin: 1.25rem 0 0.5rem; color: #0891B2;">1. Core Class Hierarchy</h4>
        <div style="background: #F1F5F9; border: 1px solid #E2E8F0; padding: 1rem; border-radius: var(--radius-sm); font-family: var(--font-mono); font-size: 0.825rem; line-height: 1.6; color: #1E293B;">
          &bull; <strong>Product:</strong> id, name, price, stockQuantity, updateStock(), display()<br>
          &bull; <strong>Customer:</strong> customerId, name, email, cartItems, addToCart(), checkout()<br>
          &bull; <strong>Order:</strong> orderId, items, totalAmount, OrderStatus enum, calculateTotal()<br>
          &bull; <strong>Payment:</strong> transactionId, PaymentMethod enum, PaymentStatus enum, verify()
        </div>

        <h4 style="margin: 1.25rem 0 0.5rem; color: #1D4ED8;">2. OOP Principles Applied</h4>
        <ul style="padding-left: 1.25rem; font-size: 0.9rem; color: #4B5563; line-height: 1.6;">
          <li><strong>Encapsulation:</strong> Private member variables accessed strictly via getters and setters with validation rules.</li>
          <li><strong>Inventory Integrity:</strong> Atomic stock deductions prevent negative counts during multi-item orders.</li>
          <li><strong>Enum State Modeling:</strong> Explicit lifecycle states: PENDING &rarr; CONFIRMED &rarr; SHIPPED &rarr; DELIVERED.</li>
        </ul>
      </div>
    `
  }
};

function openProjectModal(projectKey) {
  const modal = document.getElementById('projectModal');
  const data = projectModalData[projectKey];
  if (!modal || !data) return;

  document.getElementById('modalCategory').textContent = data.category;
  document.getElementById('modalTag').textContent = data.tag;
  document.getElementById('modalContent').innerHTML = `
    <h3 style="font-size: 1.35rem; margin-bottom: 0.85rem; color: #111827;">${data.title}</h3>
    ${data.html}
  `;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* ==========================================================================
   08. DEDICATED RESUME VIEWER & DOWNLOAD MODAL
   ========================================================================== */
function openResumeModal() {
  const modal = document.getElementById('resumeModal');
  if (!modal) return;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeResumeModal() {
  const modal = document.getElementById('resumeModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Close modals with Escape key or clicking on backdrop
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProjectModal();
    closeResumeModal();
  }
});

document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      closeProjectModal();
      closeResumeModal();
    }
  });
});

/* ==========================================================================
   09. CONTACT FORM & DIRECT EMAIL SUBMISSION
   ========================================================================== */
function handleContactSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const subject = document.getElementById('msgSubject').value.trim();
  const message = document.getElementById('msgBody').value.trim();
  const notice = document.getElementById('formNotice');

  if (!name || !email || !subject || !message) {
    if (notice) {
      notice.className = 'form-notice error';
      notice.textContent = 'Please fill out all required fields before submitting.';
    }
    return;
  }

  // Pre-configured recipient: Jiya Suteri
  const mailRecipient = 'jiya74750@gmail.com'; 
  const mailSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject} - from ${name}`);
  const mailBody = encodeURIComponent(`Hello Jiya,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\nSent via Portfolio Website`);

  const mailtoUrl = `mailto:${mailRecipient}?subject=${mailSubject}&body=${mailBody}`;

  if (notice) {
    notice.className = 'form-notice success';
    notice.textContent = 'Opening your email client with your pre-filled message...';
  }

  window.location.href = mailtoUrl;
}

function copyDraftMessage() {
  const name = document.getElementById('senderName').value.trim() || 'Your Name';
  const email = document.getElementById('senderEmail').value.trim() || 'your.email@example.com';
  const subject = document.getElementById('msgSubject').value.trim() || 'Inquiry / Connection';
  const message = document.getElementById('msgBody').value.trim() || 'Hello Jiya, I would love to connect regarding your projects and skills.';
  const notice = document.getElementById('formNotice');

  const draft = `To: Jiya Suteri <jiya74750@gmail.com>\nSubject: [Portfolio Inquiry] ${subject}\nFrom: ${name} (${email})\n\nMessage:\n${message}`;

  navigator.clipboard.writeText(draft).then(() => {
    if (notice) {
      notice.className = 'form-notice success';
      notice.textContent = 'Message draft copied to clipboard!';
      setTimeout(() => { notice.textContent = ''; }, 4000);
    }
  }).catch(() => {
    if (notice) {
      notice.className = 'form-notice error';
      notice.textContent = 'Unable to copy automatically. Please copy the text directly.';
    }
  });
}

/* ==========================================================================
   10. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
