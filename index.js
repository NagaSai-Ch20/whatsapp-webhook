const express = require('express');
const app = express();
app.use(express.json());

const VERIFY_TOKEN = 'mytoken123';
const MAKE_URL = 'https://hook.eu1.make.com/zqp7xgy1kqxoogmqtx7a3fe36f9ytmxh';

app.get('/', (req, res) => {
  res.send('OK');
});

app.get('/webhook', (req, res) => {
  if (req.query['hub.verify_token'] === VERIFY_TOKEN) {
    res.send(req.query['hub.challenge']);
  } else {
    res.sendStatus(403);
  }
});

app.post('/webhook', async (req, res) => {
  res.sendStatus(200);
  try {
    await fetch(MAKE_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(req.body)
    });
  } catch(err) {
    console.log('Error:', err.message);
  }
});

app.listen(process.env.PORT || 3000, () => console.log('Running!'));
