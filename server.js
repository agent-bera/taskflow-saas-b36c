const express = require('express');
const path = require('path');
const store = require('./lib/store');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const users = store.collection('users');
const projects = store.collection('projects');
const tasks = store.collection('tasks');

const SEED_USERS = [
  { username: 'alice' },
  { username: 'bob' },
  { username: 'charlie' }
];

const SEED_PROJECTS = [
  { name: 'Website Redesign' },
  { name: 'Mobile App' },
  { name: 'Backend API' }
];

const SEED_TASKS = [
  { name: 'Design homepage', project_id: 1, assigned_to: 1 },
  { name: 'Setup CI/CD', project_id: 2, assigned_to: 2 },
  { name: 'Write documentation', project_id: 3, assigned_to: 3 }
];

app.get('/api/health', async (req, res) => {
  try {
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/users', async (req, res) => {
  try {
    const result = await users.list();
    res.json(result);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/users/:id', async (req, res) => {
  try {
    const item = await users.get(Number(req.params.id));
    if (!item) {
      res.status(404).json({ error: 'not found' });
      return;
    }
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const item = await users.create(req.body);
    res.status(201).json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.put('/api/users/:id', async (req, res) => {
  try {
    const item = await users.update(Number(req.params.id), req.body);
    if (!item) {
      res.status(404).json({ error: 'not found' });
      return;
    }
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.delete('/api/users/:id', async (req, res) => {
  try {
    const removed = await users.remove(Number(req.params.id));
    if (!removed) {
      res.status(404).json({ error: 'not found' });
      return;
    }
    res.status(204).end();
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/projects', async (req, res) => {
  try {
    const result = await projects.list();
    res.json(result);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/projects/:id', async (req, res) => {
  try {
    const item = await projects.get(Number(req.params.id));
    if (!item) {
      res.status(404).json({ error: 'not found' });
      return;
    }
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.post('/api/projects', async (req, res) => {
  try {
    const item = await projects.create(req.body);
    res.status(201).json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.put('/api/projects/:id', async (req, res) => {
  try {
    const item = await projects.update(Number(req.params.id), req.body);
    if (!item) {
      res.status(404).json({ error: 'not found' });
      return;
    }
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.delete('/api/projects/:id', async (req, res) => {
  try {
    const removed = await projects.remove(Number(req.params.id));
    if (!removed) {
      res.status(404).json({ error: 'not found' });
      return;
    }
    res.status(204).end();
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/tasks', async (req, res) => {
  try {
    const result = await tasks.list();
    res.json(result);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/tasks/:id', async (req, res) => {
  try {
    const item = await tasks.get(Number(req.params.id));
    if (!item) {
      res.status(404).json({ error: 'not found' });
      return;
    }
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.post('/api/tasks', async (req, res) => {
  try {
    const item = await tasks.create(req.body);
    res.status(201).json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.put('/api/tasks/:id', async (req, res) => {
  try {
    const item = await tasks.update(Number(req.params.id), req.body);
    if (!item) {
      res.status(404).json({ error: 'not found' });
      return;
    }
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const removed = await tasks.remove(Number(req.params.id));
    if (!removed) {
      res.status(404).json({ error: 'not found' });
      return;
    }
    res.status(204).end();
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.use('/api/*', (req, res) => {
  res.status(404).json({ error: 'not found' });
});

async function start() {
  await users.init(SEED_USERS);
  await projects.init(SEED_PROJECTS);
  await tasks.init(SEED_TASKS);

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start();

// Safety net added by Agent Bera: a throwing handler must not kill the app.
process.on('unhandledRejection', (e) => { console.error('[unhandledRejection]', e && e.message); });
