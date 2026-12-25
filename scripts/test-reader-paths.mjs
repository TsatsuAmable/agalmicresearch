import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const read = file => readFileSync(file, 'utf8');
const json = file => JSON.parse(read(file));
const output = route => 'dist' + (route.endsWith('/') ? route + 'index.html' : route);
const home = read(output('/'));
const demos = ['/experiments/dao-bus-contract.html', '/experiments/dao-bus-dilemma.html'];

test('the homepage leads directly to a simulation, evidence and an exercise', () => {
  for (const href of [demos[1], '/results/#third-review', '/practice/#self-check']) {
    assert.ok(home.includes(`href="${href}"`), `Missing homepage link to ${href}`);
  }
  for (const demo of demos) {
    const page = read(output(demo));
    assert.ok(page.includes('href="/results/#bus"'), demo + ' should link to its findings');
    assert.ok(page.includes('href="/"'), demo + ' should link home');
  }
  assert.match(home, /<nav\b[^>]*>.*?href="\/results\/".*?<\/nav>/s);
  assert.ok(read(output('/results/')).includes('github.com/TsatsuAmable/agalmicresearch/issues/new'));
});

test('search links resolve to rendered files including both bus simulations', () => {
  const { entries } = json('dist/search-index.json');
  const paths = entries.map(entry => entry.path);
  for (const demo of demos) assert.ok(paths.includes(demo), demo);
  assert.deepEqual(paths.filter(route => !existsSync(output(route))), []);
});

test('public project lists agree on active work', () => {
  const { projects } = json('src/data/projects.json');
  const { objects } = json('dist/knowledge-index.json');
  const portfolio = json('src/data/possibilityPortfolio.json');
  const active = projects.filter(p => p.state === 'active');
  const directions = objects.filter(i => i.layer === 'direction' && i.commitment === 'active');
  assert.deepEqual(active.map(p => p.direction_id).sort(), directions.map(i => i.id).sort());
  assert.deepEqual(active.map(p => p.portfolio_id).sort(), [...portfolio.active_frontier].sort());
  for (const project of active) {
    for (const route of ['/projects/', '/explore/', '/frontier/']) {
      assert.ok(read(output(route)).includes(`id="${project.id.split(':')[1]}"`), route + project.id);
    }
  }
});

test('reader routes and section links resolve after rendering', () => {
  const routes = ['/', '/search/', '/projects/', '/research/', '/publications/', '/about/', '/practice/',
    '/explore/', '/frontier/', '/results/', '/organisational-morphogenesis/', ...demos];
  const missing = [];
  for (const route of routes) {
    const page = read(output(route));
    for (const [, href] of page.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
      const target = new URL(href, 'https://agalmicresearch.org' + route);
      if (target.origin !== 'https://agalmicresearch.org') continue;
      const file = output(target.pathname.endsWith('/') || target.pathname.includes('.')
        ? target.pathname : target.pathname + '/');
      if (!existsSync(file) || (target.hash && !read(file).includes(`id="${target.hash.slice(1)}"`))) {
        missing.push(`${route} -> ${href}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});
