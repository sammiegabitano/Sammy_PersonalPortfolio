// Dynamic footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile navigation toggle
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navMenu.classList.remove('open'));
});

// Scroll reveal animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Project details modal
const projectData = {
  lpmas: {
    title: 'LPMAS — Light Pollution Monitoring and Alert System',
    image: 'src/775374425_37771005789213277_7925855005269244136_n.png',
    desc: 'An IoT-Based Light Pollution Monitoring and Alert System for Greenhouse Floriculture in Sankanan, Manolo Fortich, Bukidnon. Built to monitor ambient light levels and deliver timely alerts for controlled greenhouse environments. Commercial floriculture crops rely on strict dark-period cycles to bloom predictably. Unmonitored external artificial light intrusion around greenhouses disrupts flowering schedules and crop quality. Coordinated hardware sensor integration and a web monitoring dashboard that tracks ambient nighttime lux levels inside Sankanan greenhouses and triggers timely alerts when light thresholds are exceeded.',
    tags: ['IoT', 'Monitoring & Alerts', 'Web Dashboard', 'Project Management'],
  },
  shafd: {
    title: 'SHA-FD — Local Farmers Market Geo-Mapping',
    image: 'src/Gemini_Generated_Image.jpeg',
    desc: 'A GeoMapping project for Local Farmers Markets and Fruit Stands near Syre Highway, making it easier for commuters and residents to discover local produce vendors. Travelers and local buyers often miss seasonal fruit stands and small-scale farmers markets along Syre Highway due to limited online visibility and scattered location information. Organized and built an interactive geo-mapping interface highlighting verified vendor pins, market categories, and clear route references near Syre Highway.',
    tags: ['Geo-Mapping', 'HTML & CSS', 'JavaScript', 'Community Tech'],
  },
};

const projectModal = document.getElementById('project-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalTags = document.getElementById('modal-tags');

document.querySelectorAll('[data-project]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const info = projectData[btn.dataset.project];
    if (!info) return;
    modalImg.src = info.image;
    modalTitle.textContent = info.title;
    modalDesc.textContent = info.desc;
    modalTags.innerHTML = info.tags.map((t) => `<li>${t}</li>`).join('');
    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
  });
});

document.getElementById('close-project-modal').addEventListener('click', () => {
  projectModal.classList.remove('active');
  projectModal.setAttribute('aria-hidden', 'true');
});

projectModal.addEventListener('click', (e) => {
  if (e.target === projectModal) {
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
  }
});

// Interactive To-Do List Demo
const todoModal = document.getElementById('todo-modal');
const openTodoBtn = document.getElementById('open-todo-demo');
const closeTodoBtn = document.getElementById('close-todo-modal');
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

let todos = JSON.parse(localStorage.getItem('slg_todos')) || [
  { text: 'Review project timeline', done: true },
  { text: 'Prepare presentation slides', done: false },
];

function renderTodos() {
  todoList.innerHTML = '';
  todos.forEach((item, index) => {
    const li = document.createElement('li');
    if (item.done) li.classList.add('done');

    const span = document.createElement('span');
    span.textContent = item.text;
    span.addEventListener('click', () => {
      todos[index].done = !todos[index].done;
      saveAndRender();
    });

    const del = document.createElement('button');
    del.className = 'todo-delete';
    del.textContent = 'Remove';
    del.addEventListener('click', () => {
      todos.splice(index, 1);
      saveAndRender();
    });

    li.append(span, del);
    todoList.appendChild(li);
  });
}

function saveAndRender() {
  localStorage.setItem('slg_todos', JSON.stringify(todos));
  renderTodos();
}

openTodoBtn.addEventListener('click', () => {
  renderTodos();
  todoModal.classList.add('active');
  todoModal.setAttribute('aria-hidden', 'false');
});

closeTodoBtn.addEventListener('click', () => {
  todoModal.classList.remove('active');
  todoModal.setAttribute('aria-hidden', 'true');
});

todoModal.addEventListener('click', (e) => {
  if (e.target === todoModal) {
    todoModal.classList.remove('active');
    todoModal.setAttribute('aria-hidden', 'true');
  }
});

todoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  todoInput.value = '';
  saveAndRender();
});

// Copy email button
const copyEmailBtn = document.getElementById('copy-email-btn');
const contactEmailLink = document.getElementById('contact-email-link');

if (copyEmailBtn && contactEmailLink) {
  copyEmailBtn.addEventListener('click', async () => {
    const emailText = contactEmailLink.textContent.trim();
    try {
      await navigator.clipboard.writeText(emailText);
      copyEmailBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
      }, 2000);
    } catch {
      copyEmailBtn.textContent = 'Select email';
    }
  });
}

// Copy phone button
const copyPhoneBtn = document.getElementById('copy-phone-btn');
const contactPhoneLink = document.getElementById('contact-phone-link');

if (copyPhoneBtn && contactPhoneLink) {
  copyPhoneBtn.addEventListener('click', async () => {
    const phoneText = contactPhoneLink.textContent.trim();
    try {
      await navigator.clipboard.writeText(phoneText);
      copyPhoneBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyPhoneBtn.textContent = 'Copy';
      }, 2000);
    } catch {
      copyPhoneBtn.textContent = 'Select number';
    }
  });
}

// Contact form (sends directly to your email via FormSubmit)
const contactForm = document.getElementById('contact-form');
const contactFeedback = document.getElementById('contact-feedback');
const sendBtn = document.getElementById('send-btn');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('sender-name').value.trim();
  const email = document.getElementById('sender-email').value.trim();
  const message = document.getElementById('sender-message').value.trim();

  sendBtn.disabled = true;
  sendBtn.textContent = 'Sending...';
  contactFeedback.textContent = '';

  try {
    const response = await fetch('https://formsubmit.co/ajax/samanthagabitano015@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: name,
        email: email,
        message: message,
        _subject: `Portfolio Inquiry from ${name}`,
      }),
    });

    if (response.ok) {
      contactFeedback.textContent = `Thanks, ${name}! Your message has been sent.`;
      contactForm.reset();
    } else {
      contactFeedback.textContent = 'Something went wrong. Please try again.';
    }
  } catch (error) {
    contactFeedback.textContent = 'Network error. Please check your connection and try again.';
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = 'Send Message';
  }
});
