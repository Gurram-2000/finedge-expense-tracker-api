const transactionSchema = {
  id: 'string',
  type: 'income|expense',
  category: 'string',
  amount: 'number',
  date: 'string'
};

module.exports = transactionSchema;