const suggestSavings = (balance, expenses) => {
  if (balance < 0) return 'You are overspending. Try to reduce expenses.';
  if (expenses > balance * 0.5) return 'Consider saving more.';
  return 'Good job on managing finances!';
};

const autoCategorize = (description) => {
  if (description.toLowerCase().includes('food')) return 'Food';
  if (description.toLowerCase().includes('rent')) return 'Housing';
  return 'Other';
};

module.exports = { suggestSavings, autoCategorize };