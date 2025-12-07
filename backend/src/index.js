import express from 'express';
import cors from 'cors';
import salesRoutes from './routes/salesRoutes.js';
import { loadSalesData } from './services/dataService.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/sales', salesRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

// Initialize data and start server
async function startServer() {
  console.log('Loading sales data...');
  await loadSalesData();
  console.log('Data loaded successfully!');
  
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

