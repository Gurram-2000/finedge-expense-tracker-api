const validator = (req, res, next) => {
  if (req.url.startsWith('/transactions') && req.method === 'POST') {
    const { type, amount } = req.body;
    if (!type || !['income', 'expense'].includes(type)) {
      return res.status(400).json({ message: 'Invalid type' });
    }
    if (!amount || typeof amount !== 'number' || amount <= 0) {
      return res.status(400).json({ message: 'Invalid amount' });
    }
  }
  next();
};

module.exports = validator;