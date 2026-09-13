const express = require('express');
const path = require('path');
const app = express();
const axios = require('axios');
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000';

app.use(express.static(path.join(__dirname, 'views')));
app.use(express.json());
app.get('/api-data', async (req, res) => {
  try {
    const response = await axios.get(`${BACKEND_URL}/api/data`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Backend unreachable', backendUrl: BACKEND_URL });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});
app.post('/process-name', async (req, res) => {
  try {
    const response = await axios.post(`${BACKEND_URL}/process`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Backend unreachable', backendUrl: BACKEND_URL });
  }
});
const PORT = 3000;
app.listen(PORT, '0.0.0.0' , () => {
  console.log(`Frontend running on http://localhost:${PORT}`);
  console.log(`Targeting Flask Backend at: ${BACKEND_URL}`);
});
