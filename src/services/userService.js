const fs = require('fs/promises');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const usersFile = path.join(__dirname, '../data/users.json');

const createUser = async (userData) => {
  const users = await getUsers();
  const newUser = { id: uuidv4(), ...userData };
  users.push(newUser);
  await fs.writeFile(usersFile, JSON.stringify(users, null, 2));
  return newUser;
};

const getUsers = async () => {
  try {
    const data = await fs.readFile(usersFile, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
};

module.exports = { createUser, getUsers };