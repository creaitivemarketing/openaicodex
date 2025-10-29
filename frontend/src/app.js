const API_BASE_URL = 'http://localhost:4000/api';

const renderServices = (services) => {
  const container = document.getElementById('services-grid');
  container.innerHTML = services
    .map(
      (service) => `
        <article class="card">
          <h3>${service.name}</h3>
          <p>${service.summary}</p>
          <ul>
            ${service.capabilities.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </article>
      `
    )
    .join('');
};

const renderPackages = (packages) => {
  const container = document.getElementById('packages-grid');
  container.innerHTML = packages
    .map(
      (pkg) => `
        <article class="card card--highlight">
          <header>
            <p class="label">${pkg.level}</p>
            <h3>${pkg.name}</h3>
            <p class="price">$${pkg.price.toLocaleString()}</p>
          </header>
          <p>${pkg.description}</p>
          <p class="meta">Duration: ${pkg.durationWeeks} weeks</p>
          <ul>
            ${pkg.outcomes.map((outcome) => `<li>${outcome}</li>`).join('')}
          </ul>
        </article>
      `
    )
    .join('');
};

const renderPlaybooks = (playbooks) => {
  const container = document.getElementById('playbooks-grid');
  container.innerHTML = playbooks
    .map(
      (playbook, index) => `
        <article class="timeline__item ${index % 2 === 0 ? 'left' : 'right'}">
          <div class="timeline__content">
            <h3>${playbook.title}</h3>
            <p class="headline">${playbook.headline}</p>
            <ol>
              ${playbook.steps.map((step) => `<li>${step}</li>`).join('')}
            </ol>
          </div>
        </article>
      `
    )
    .join('');
};

const renderFaqs = (faqs) => {
  const container = document.getElementById('faqs-list');
  container.innerHTML = faqs
    .map(
      (faq) => `
        <details>
          <summary>${faq.question}</summary>
          <p>${faq.answer}</p>
        </details>
      `
    )
    .join('');
};

const fetchData = async () => {
  try {
    const [servicesRes, packagesRes, playbooksRes, faqsRes] = await Promise.all([
      fetch(`${API_BASE_URL}/services`),
      fetch(`${API_BASE_URL}/packages`),
      fetch(`${API_BASE_URL}/playbooks`),
      fetch(`${API_BASE_URL}/faqs`)
    ]);

    if (!servicesRes.ok || !packagesRes.ok || !playbooksRes.ok || !faqsRes.ok) {
      throw new Error('Failed to load agency data.');
    }

    const [services, packages, playbooks, faqs] = await Promise.all([
      servicesRes.json(),
      packagesRes.json(),
      playbooksRes.json(),
      faqsRes.json()
    ]);

    renderServices(services);
    renderPackages(packages);
    renderPlaybooks(playbooks);
    renderFaqs(faqs);
  } catch (error) {
    console.error(error);
    const sections = document.querySelectorAll('.section');
    sections.forEach((section) => {
      const message = document.createElement('p');
      message.className = 'error';
      message.textContent = 'We are refreshing our data sources. Please retry in a moment.';
      section.appendChild(message);
    });
  }
};

const setupContactForm = () => {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusEl.textContent = 'Sending...';
    const formData = new FormData(form);
    const payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
      company: formData.get('company')
    };

    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        throw new Error('Unable to submit form');
      }
      const result = await response.json();
      statusEl.textContent = result.summary;
      form.reset();
    } catch (error) {
      statusEl.textContent = 'We could not send your request. Please email hello@novaforge.ai instead.';
    }
  });
};

const setYear = () => {
  const yearSpan = document.getElementById('year');
  yearSpan.textContent = new Date().getFullYear();
};

fetchData();
setupContactForm();
setYear();
