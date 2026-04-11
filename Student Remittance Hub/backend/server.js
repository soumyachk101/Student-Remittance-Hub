const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Mock Database arrays
const transactions = [];
const universities = [
  { id: 'stanford', name: 'Stanford University', wallet: 'GA...' },
  { id: 'mit', name: 'MIT', wallet: 'GB...' },
  { id: 'harvard', name: 'Harvard University', wallet: 'GC...' },
];

app.get('/api/universities', (req, res) => {
  res.json(universities);
});

app.get('/api/transactions', (req, res) => {
  // Mock logic to return transactions
  res.json({ success: true, count: transactions.length, data: transactions });
});

app.post('/api/transactions', (req, res) => {
  const { studentId, universityId, amountLocal, targetAmountUSDC, exchangeRate } = req.body;
  
  if(!studentId || !universityId || !amountLocal) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const newTx = {
    id: `tx_${Date.now()}`,
    studentId,
    universityId,
    amountLocal,
    targetAmountUSDC,
    exchangeRate,
    status: 'pending',
    createdAt: new Date()
  };

  transactions.push(newTx);
  res.status(201).json({ success: true, data: newTx });
});

app.get('/api/fx-rates', (req, res) => {
  // Mock FX rate logic
  res.json({
    from: "INR",
    to: "USDC",
    rate: 0.01197 // 1 INR = ~0.01197 USDC (or 1 USDC = 83.5 INR)
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
