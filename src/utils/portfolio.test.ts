import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  filterProjects,
  getNextTheme,
  hasValidationErrors,
  validateContactForm,
  type ProjectItem,
} from './portfolio';

const sampleProjects: ProjectItem[] = [
  {
    id: 'swag-labs',
    title: 'Swag Labs E-Commerce Testing Project',
    year: '2026',
    category: 'qa-testing',
    categoryLabel: 'QA & Testing',
    summary: 'Manual testing across 8 modules.',
    roleOrNote: 'Manual Testing',
    deliverables: ['Test Plan'],
    imageUrl: '/src/assets/images/sample1.jpg',
    imageAlt: 'Swag Labs testing preview',
  },
  {
    id: 'ai-iot-line',
    title: 'AI and IoT Production Line Quality Monitoring System',
    year: '2025',
    category: 'hardware-iot',
    categoryLabel: 'Hardware & IoT',
    summary: 'Computer vision quality monitoring.',
    roleOrNote: 'Graded Excellent',
    deliverables: ['System Test Cases'],
    imageUrl: '/src/assets/images/sample2.jpg',
    imageAlt: 'IoT line preview',
  },
];

test('filterProjects returns all projects when category is all', () => {
  assert.equal(filterProjects(sampleProjects, 'all').length, 2);
});

test('filterProjects filters strictly by qa-testing and hardware-iot', () => {
  const qa = filterProjects(sampleProjects, 'qa-testing');
  assert.equal(qa.length, 1);
  assert.equal(qa[0].id, 'swag-labs');

  const iot = filterProjects(sampleProjects, 'hardware-iot');
  assert.equal(iot.length, 1);
  assert.equal(iot[0].id, 'ai-iot-line');
});

test('validateContactForm rejects empty and malformed inputs', () => {
  const emptyErrors = validateContactForm({ name: ' ', email: '', message: 'short' });
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const badEmailErrors = validateContactForm({
    name: 'Nadia Hassan',
    email: 'invalid-email',
    message: 'We would like to schedule a QA Engineer interview.',
  });
  assert.equal(badEmailErrors.name, undefined);
  assert.ok(badEmailErrors.email);
  assert.equal(badEmailErrors.message, undefined);
});

test('validateContactForm accepts complete valid submissions', () => {
  const errors = validateContactForm({
    name: 'Karim Adel',
    email: 'karim@company.com',
    message: 'Interested in discussing a Junior QA Engineer role in Cairo.',
  });
  assert.equal(hasValidationErrors(errors), false);
});

test('buildMailtoHref encodes subject and body with spaces as %20', () => {
  const href = buildMailtoHref(
    {
      name: 'Mona Ali',
      email: 'mona@example.com',
      message: 'Hello Wael, let us connect.',
    },
    'waelmohamed111www@gmail.com'
  );
  assert.ok(href.startsWith('mailto:waelmohamed111www@gmail.com?'));
  assert.ok(href.includes('subject=QA%20Portfolio%20Inquiry%20from%20Mona%20Ali'));
  assert.ok(href.includes('Reply-To%3A%20mona%40example.com'));
  assert.equal(href.includes('+'), false);
});

test('getNextTheme toggles between light and dark', () => {
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');
});
