const fs = require('fs/promises');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const transactionsFile = path.join(__dirname, '../data/transactions.json');

const createTransaction = async (transactionData) => {
  const transactions = await getTransactions();
  const newTransaction = { id: uuidv4(), ...transactionData };
  transactions.push(newTransaction);
  await fs.writeFile(transactionsFile, JSON.stringify(transactions, null, 2));
  return newTransaction;
};

const getAllTransactions = async () => {
  return await getTransactions();
};

const getTransactionById = async (id) => {
  const transactions = await getTransactions();
  return transactions.find(t => t.id === id);
};

const updateTransaction = async (id, updateData) => {
  const transactions = await getTransactions();
  const index = transactions.findIndex(t => t.id === id);
  if (index === -1) return null;
  transactions[index] = { ...transactions[index], ...updateData };
  await fs.writeFile(transactionsFile, JSON.stringify(transactions, null, 2));
  return transactions[index];
};

const deleteTransaction = async (id) => {
  const transactions = await getTransactions();
  const index = transactions.findIndex(t => t.id === id);
  if (index === -1) return null;
  transactions.splice(index, 1);
  await fs.writeFile(transactionsFile, JSON.stringify(transactions, null, 2));
  return true;
};

const getSummary = async () => {
  const transactions = await getTransactions();
  let income = 0;
  let expenses = 0;
  transactions.forEach(t => {
    if (t.type === 'income') income += t.amount;
    else if (t.type === 'expense') expenses += t.amount;
  });
  return { totalIncome: income, totalExpenses: expenses, balance: income - expenses };
};

const getTransactions = async () => {
  try {
    const data = await fs.readFile(transactionsFile, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
};

module.exports = { createTransaction, getAllTransactions, getTransactionById, updateTransaction, deleteTransaction, getSummary };