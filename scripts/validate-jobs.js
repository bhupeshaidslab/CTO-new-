#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');

const DATA_PATH = path.join(__dirname, '..', 'data', 'jobs.json');
const REQUIRED_FIELDS = ['slug', 'title', 'department', 'location', 'workplace', 'description', 'responsibilities', 'requirements', 'applyUrl'];
const WORKPLACE_VALUES = new Set(['On-site', 'Hybrid', 'Remote']);

function main() {
  const payload = loadData(DATA_PATH);
  const errors = [];
  const warnings = [];
  const seenSlugs = new Set();

  payload.forEach((job, index) => {
    const context = `jobs[${index}]`;

    REQUIRED_FIELDS.forEach((field) => {
      if (!hasValue(job[field])) {
        errors.push(`${context}: missing required field \`${field}\`.`);
      }
    });

    if (typeof job.slug === 'string') {
      if (!/^([a-z0-9]+(-[a-z0-9]+)*)$/.test(job.slug)) {
        errors.push(`${context}: slug '${job.slug}' must contain only lowercase letters, numbers, and dashes.`);
      }
      if (seenSlugs.has(job.slug)) {
        errors.push(`${context}: duplicate slug '${job.slug}'.`);
      }
      seenSlugs.add(job.slug);
    }

    if (job.workplace && !WORKPLACE_VALUES.has(job.workplace)) {
      errors.push(`${context}: workplace '${job.workplace}' must be one of ${Array.from(WORKPLACE_VALUES).join(', ')}.`);
    }

    validateList(job.responsibilities, `${context}.responsibilities`, errors);
    validateList(job.requirements, `${context}.requirements`, errors);

    if (job.applyUrl && !isValidHttpUrl(job.applyUrl)) {
      errors.push(`${context}: applyUrl '${job.applyUrl}' must be a valid http(s) URL.`);
    }

    if (job.postedDate && Number.isNaN(new Date(job.postedDate).getTime())) {
      warnings.push(`${context}: postedDate '${job.postedDate}' is not a valid date string.`);
    }
  });

  if (errors.length > 0) {
    console.error('\nJob data failed validation:\n');
    errors.forEach((message) => console.error(`• ${message}`));
    console.error(`\n${errors.length} error(s) found.`);
    process.exitCode = 1;
  } else {
    console.log(`✅ Job data valid. ${payload.length} openings found.`);
  }

  if (warnings.length > 0) {
    console.warn('\nWarnings:\n');
    warnings.forEach((message) => console.warn(`• ${message}`));
  }
}

function loadData(filePath) {
  let raw;
  try {
    raw = fs.readFileSync(filePath, 'utf8');
  } catch (error) {
    console.error(`Unable to read job data at ${filePath}.`);
    process.exit(1);
  }

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      console.error('Job data must be a JSON array of job objects.');
      process.exit(1);
    }
    return parsed;
  } catch (error) {
    console.error('Unable to parse jobs.json. Ensure it contains valid JSON.');
    console.error(error.message);
    process.exit(1);
  }
}

function hasValue(value) {
  if (Array.isArray(value)) {
    return value.length > 0;
  }
  return value !== null && value !== undefined && String(value).trim().length > 0;
}

function validateList(list, context, errors) {
  if (!Array.isArray(list) || list.length === 0) {
    errors.push(`${context}: must be a non-empty array of bullet points.`);
    return;
  }

  list.forEach((item, idx) => {
    if (!hasValue(item)) {
      errors.push(`${context}[${idx}]: contains an empty entry.`);
    }
  });
}

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch (error) {
    return false;
  }
}

if (require.main === module) {
  main();
}
