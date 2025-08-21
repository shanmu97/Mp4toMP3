const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const app = express();

app.use(cors({
  origin: 'https://symmetrical-waffle-rqvj7gjqx5pcw767-5173.app.github.dev',
  credentials: true
}));

app.use(express.json({ limit: '1gb' }));
app.use(express.urlencoded({ extended: true, limit: '1gb' }));
app.use('/api', routes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
