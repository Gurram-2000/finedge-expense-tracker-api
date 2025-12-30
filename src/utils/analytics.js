const calculateMonthlyTrends = (transactions) => {
  const trends = {};
  transactions.forEach(t => {
    const month = new Date(t.date).toISOString().slice(0, 7);
    if (!trends[month]) trends[month] = { income: 0, expenses: 0 };
    if (t.type === 'income') trends[month].income += t.amount;
    else trends[month].expenses += t.amount;
  });
  return trends;
};

module.exports = { calculateMonthlyTrends };