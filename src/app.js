const express = require('express');
const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(express.json());
app.use(require('./middleware/logger'));
app.use(require('./middleware/validator'));

// Routes
app.use('/user', require('./routes/userRoutes'));
app.use('/users', require('./routes/userRoutes'));
app.use('/transactions', require('./routes/transactionRoutes'));

// Health check
app.get('/health', (req, res) => res.status(200).send('OK'));

// Summary
app.get('/summary', require('./controllers/transactionController').getSummary);

// 404 handler
app.use((req, res) => res.status(404).json({ message: 'Not Found' }));

// Error handling
app.use(require('./middleware/errorHandler'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;