const DATA_URL = './data/jobs.json';

const dom = {
  title: document.getElementById('job-title'),
  summary: document.getElementById('job-summary'),
  department: document.getElementById('job-department'),
  location: document.getElementById('job-location'),
  workplace: document.getElementById('job-workplace'),
  experience: document.getElementById('job-experience'),
  posted: document.getElementById('job-posted'),
  metaContainer: document.querySelector('.job-hero__meta'),
  description: document.getElementById('job-description'),
  responsibilities: document.getElementById('job-responsibilities'),
  requirements: document.getElementById('job-requirements'),
  content: document.getElementById('job-content'),
  applyCta: document.getElementById('apply-cta'),
  applyWarning: document.getElementById('apply-warning')
};

document.addEventListener('DOMContentLoaded', () => {
  loadJob();
});

async function loadJob() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');

  if (!slug) {
    return renderMissingJob('We could not determine which role to display.');
  }

  try {
    const response = await fetch(DATA_URL, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Failed to load job data (${response.status})`);
    }
    const jobs = await response.json();
    if (!Array.isArray(jobs)) {
      throw new Error('Job data must be an array.');
    }

    const job = jobs.find((item) => item.slug === slug);
    if (!job) {
      return renderMissingJob('That opening is no longer available.');
    }

    renderJob(job);
  } catch (error) {
    renderMissingJob(error.message);
  }
}

function renderJob(job) {
  if (!dom.content) return;

  dom.content.setAttribute('aria-busy', 'false');

  dom.title.textContent = job.title;
  document.title = `${job.title} | Careers`;
  dom.summary.textContent = job.summary || '';
  dom.summary.hidden = !hasValue(job.summary);

  setMeta(dom.department, job.department);
  setMeta(dom.location, job.location);
  setMeta(dom.workplace, job.workplace);
  setMeta(dom.experience, job.experienceLevel ? `${job.experienceLevel} level` : '');
  setMeta(dom.posted, job.postedDate ? `Posted ${formatDate(job.postedDate)}` : '');
  refreshMetaSeparators();

  dom.description.textContent = job.description || '';
  populateList(dom.responsibilities, job.responsibilities);
  populateList(dom.requirements, job.requirements);

  configureApplyCta(job.applyUrl);
}

function renderMissingJob(message) {
  dom.content?.setAttribute('aria-busy', 'false');
  dom.title.textContent = 'Role unavailable';
  dom.summary.textContent = message;
  dom.summary.hidden = !hasValue(message);
  dom.description.textContent = '';
  dom.responsibilities.innerHTML = '';
  dom.requirements.innerHTML = '';
  setMeta(dom.department, '');
  setMeta(dom.location, '');
  setMeta(dom.workplace, '');
  setMeta(dom.experience, '');
  setMeta(dom.posted, '');
  refreshMetaSeparators();
  dom.applyCta.setAttribute('aria-disabled', 'true');
  dom.applyCta.setAttribute('tabindex', '-1');
  dom.applyWarning.hidden = false;
}

function setMeta(element, value) {
  if (!element) return;
  const visible = hasValue(value);
  if (visible) {
    element.textContent = value;
    element.hidden = false;
    element.dataset.visible = 'true';
  } else {
    element.textContent = '';
    element.hidden = true;
    element.dataset.visible = 'false';
  }
}

function populateList(listElement, items) {
  if (!listElement) return;
  listElement.innerHTML = '';
  const values = Array.isArray(items) ? items.filter((item) => hasValue(item)) : [];
  if (values.length === 0) {
    const emptyMessage = document.createElement('li');
    emptyMessage.textContent = 'No information available.';
    emptyMessage.className = 'muted job-detail__empty';
    listElement.appendChild(emptyMessage);
    return;
  }

  values.forEach((item) => {
    const listItem = document.createElement('li');
    listItem.textContent = item;
    listElement.appendChild(listItem);
  });
}

function refreshMetaSeparators() {
  if (!dom.metaContainer) return;
  const items = Array.from(dom.metaContainer.querySelectorAll('span'));
  let firstVisible = true;

  items.forEach((item) => {
    if (item.hidden || item.dataset.visible !== 'true') {
      item.dataset.separator = 'false';
      return;
    }

    if (firstVisible) {
      item.dataset.separator = 'false';
      firstVisible = false;
    } else {
      item.dataset.separator = 'true';
    }
  });
}

function configureApplyCta(url) {
  if (!dom.applyCta) return;

  if (isValidUrl(url)) {
    dom.applyCta.removeAttribute('aria-disabled');
    dom.applyCta.removeAttribute('tabindex');
    dom.applyCta.href = url;
    dom.applyWarning.hidden = true;
  } else {
    dom.applyCta.setAttribute('aria-disabled', 'true');
    dom.applyCta.setAttribute('tabindex', '-1');
    dom.applyCta.href = '#';
    dom.applyWarning.hidden = false;
  }
}

function isValidUrl(maybeUrl) {
  if (!maybeUrl || typeof maybeUrl !== 'string') {
    return false;
  }
  try {
    const parsed = new URL(maybeUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch (error) {
    return false;
  }
}

function hasValue(value) {
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  return value !== null && value !== undefined;
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}
