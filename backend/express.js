// backend/api/server.js
const express = require('express');

const app = express();
const PORT = 3000; // make sure this matches your Playwright config

// Middleware example
app.use(express.json());


// Example API route
app.get('/api', (req, res) => {
  res.json({ message: 'Hello API!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});