const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
    res.send('Indicai API is running');
});

// Future API routes can go here
// app.use('/api/leads', leadRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
