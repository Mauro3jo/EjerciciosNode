const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const app = require('../app');

test('Express serves public assets and the users route on loopback', async (t) => {
  const server = app.listen(0, '127.0.0.1');
  t.after(() => new Promise(resolve => server.close(resolve)));
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;

  const home = await fetch(`${base}/`);
  assert.equal(home.status, 200);
  assert.match(await home.text(), /Welcome to Express/);

  const css = await fetch(`${base}/stylesheets/style.css`);
  assert.equal(css.status, 200);
  assert.match(css.headers.get('content-type'), /text\/css/);

  const users = await fetch(`${base}/users`);
  assert.equal(users.status, 200);
  assert.equal(await users.text(), 'respond with a resource');

  const absent = await fetch(`${base}/nonexistent`);
  assert.equal(absent.status, 404);
});
