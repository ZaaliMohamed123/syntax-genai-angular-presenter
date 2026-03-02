const express = require('express');
const axios = require('axios');
const app = express();
const port = 3000;

app.use(express.json());

app.post('/presentation', async (req, res) => {
  let { url } = req.body;

  if (!url) {
    return res.status(400).send({ error: 'URL is required in body' });
  }

  try {
    // Fix: The agent sometimes adds a stray ')' at the end of the URL which breaks the signature
    // Remove trailing ), ], } characters
    url = url.replace(/[)>\]]+$/, '');

    console.log(`[Proxy] Cleaned URL: ${url}`);

    const response = await axios.get(url, { responseType: 'text' });

    console.log(`[Proxy] Success! Sending ${response.data.length} chars.`);
    res.header('Access-Control-Allow-Origin', '*');
    res.send(response.data);
  } catch (error) {
    const status = error.response ? error.response.status : 500;
    const message = error.response ? error.response.data : error.message;
    console.error(`[Proxy] Error: Status ${status}`);
    res.status(status).send({ error: message });
  }
});

app.listen(port, () => {
  console.log(`[Proxy] Server listening at http://localhost:${port}`);
});
