const DATA_URL = './data/jobs.json';

const state = {
  jobs: [],
  filters: {
    search: '',
    department: 'all',
    location: 'all',
    workplace: 'all',
    experience: 'all'
  }
};

const dom = {
  resultsContainer: document.getElementById('results-container'),
  emptyState: document.getElementById('empty-state'),
  jobCount: document.getElementById('job-count'),
  departmentSelect: document.getElementById('department'),
  locationSelect: document.getElementById('location'),
  workplaceSelect: document.getElementById('workplace'),
  experienceSelect: document.getElementById('experience'),
  searchInput: document.getElementById('search'),
  resultsSection: document.querySelector('.results')
};

document.addEventListener('DOMContentLoaded', () => {
  initialiseFilters();
  attachEventListeners();
  loadJobs();
});

function initialiseFilters() {
  dom.resultsSection?.setAttribute('aria-busy', 'true');
}

function attachEventListeners() {
  const debouncedSearch = debounce((event) => {
    state.filters.search = event.target.value.trim().toLowerCase();
    renderJobs();
  }, 180);

  dom.searchInput?.addEventListener('input', debouncedSearch);

  dom.departmentSelect?.addEventListener('change', (event) => {
    state.filters.department = event.target.value;
    renderJobs();
  });

  dom.locationSelect?.addEventListener('change', (event) => {
    state.filters.location = event.target.value;
    renderJobs();
  });

  dom.workplaceSelect?.addEventListener('change', (event) => {
    state.filters.workplace = event.target.value;
    renderJobs();
  });

  dom.experienceSelect?.addEventListener('change', (event) => {
    state.filters.experience = event.target.value;
    renderJobs();
  });
}

async function loadJobs() {
  try {
    const response = await fetch(DATA_URL, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Failed to load job data (${response.status})`);
    }
    const payload = await response.json();
    if (!Array.isArray(payload)) {
      throw new Error('Job data must be an array.');
    }

    state.jobs = payload;
    populateFilterOptions(payload);
    renderJobs();
  } catch (error) {
    showError(error.message);
  } finally {
    dom.resultsSection?.setAttribute('aria-busy', 'false');
  }
}

function populateFilterOptions(jobs) {
  const departments = new Set();
  const locations = new Set();
  const experienceLevels = new Set();

  jobs.forEach((job) => {
    if (job.department) {
      departments.add(job.department);
    }
    if (job.location) {
      locations.add(job.location);
    }
    if (job.experienceLevel) {
      experienceLevels.add(job.experienceLevel);
    }
  });

  populateSelect(dom.departmentSelect, [...departments].sort(), 'All departments');
  populateSelect(dom.locationSelect, [...locations].sort(), 'Any location');
  populateSelect(dom.experienceSelect, [...experienceLevels].sort(), 'All levels');
}

function populateSelect(selectElement, values, defaultLabel) {
  if (!selectElement) return;
  const currentValue = selectElement.value;

  selectElement.innerHTML = '';
  const defaultOption = document.createElement('option');
  defaultOption.value = 'all';
  defaultOption.textContent = defaultLabel;
  selectElement.appendChild(defaultOption);

  values.forEach((value) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    selectElement.appendChild(option);
  });

  if ([...selectElement.options].some((option) => option.value === currentValue)) {
    selectElement.value = currentValue;
  } else {
    selectElement.value = 'all';
  }
}

function renderJobs() {
  dom.resultsSection?.setAttribute('aria-busy', 'true');
  const filtered = getFilteredJobs();
  updateJobCount(filtered.length);
  dom.resultsContainer.innerHTML = '';

  if (filtered.length === 0) {
    dom.emptyState.hidden = false;
    dom.resultsSection?.setAttribute('aria-busy', 'false');
    return;
  }

  dom.emptyState.hidden = true;
  const template = document.getElementById('job-card-template');

  filtered
    .sort((a, b) => new Date(b.postedDate || 0) - new Date(a.postedDate || 0))
    .forEach((job) => {
      const clone = template.content.cloneNode(true);
      const titleEl = clone.querySelector('.job-card__title');
      const summaryEl = clone.querySelector('.job-card__summary');
      const departmentEl = clone.querySelector('.job-card__department');
      const locationEl = clone.querySelector('.job-card__location');
      const workplaceEl = clone.querySelector('.job-card__workplace');
      const experienceEl = clone.querySelector('.job-card__experience-level');
      const tagsList = clone.querySelector('.job-card__tags');
      const cta = clone.querySelector('.job-card__cta');

      titleEl.textContent = job.title;
      titleEl.setAttribute('id', `${job.slug}-title`);
      summaryEl.textContent = job.summary || '';
      departmentEl.textContent = job.department || '—';
      locationEl.textContent = job.location || '—';
      workplaceEl.textContent = job.workplace || '—';
      experienceEl.textContent = job.experienceLevel || '—';

      const tagValues = Array.isArray(job.tags) ? job.tags.slice(0, 6) : [];
      tagsList.innerHTML = '';
      tagValues.forEach((tag) => {
        const li = document.createElement('li');
        li.textContent = tag;
        tagsList.appendChild(li);
      });

      cta.href = `./job.html?slug=${encodeURIComponent(job.slug)}`;
      cta.setAttribute('aria-describedby', `${job.slug}-title`);

      dom.resultsContainer.appendChild(clone);
    });

  dom.resultsSection?.setAttribute('aria-busy', 'false');
}

function getFilteredJobs() {
  const searchTerm = state.filters.search;
  return state.jobs.filter((job) => {
    if (state.filters.department !== 'all' && job.department !== state.filters.department) {
      return false;
    }

    if (state.filters.location !== 'all' && job.location !== state.filters.location) {
      return false;
    }

    if (state.filters.workplace !== 'all' && job.workplace !== state.filters.workplace) {
      return false;
    }

    if (state.filters.experience !== 'all' && job.experienceLevel !== state.filters.experience) {
      return false;
    }

    if (!searchTerm) {
      return true;
    }

    const haystack = [
      job.title,
      job.department,
      job.location,
      job.summary,
      ...(Array.isArray(job.tags) ? job.tags : [])
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return haystack.includes(searchTerm);
  });
}

function updateJobCount(count) {
  if (!dom.jobCount) return;
  const label = count === 1 ? 'role' : 'roles';
  dom.jobCount.textContent = `${count} open ${label}`;
}

function showError(message) {
  dom.resultsContainer.innerHTML = '';
  const error = document.createElement('p');
  error.className = 'empty-state';
  error.textContent = message;
  dom.resultsContainer.appendChild(error);
  dom.emptyState.hidden = true;
  updateJobCount(0);
  dom.resultsSection?.setAttribute('aria-busy', 'false');
}

function debounce(fn, wait = 200) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), wait);
  };
}
