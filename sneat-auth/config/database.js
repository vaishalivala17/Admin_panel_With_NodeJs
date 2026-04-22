const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const DB_PATH = path.join(__dirname, '../db/users.json');
const DB_DIR = path.join(__dirname, '../db');

// Ensure db directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Ensure db file exists
if (!fs.existsSync(DB_PATH)) {
  fs.writeFileSync(DB_PATH, JSON.stringify([], null, 2));
}

class Database {
  static readUsers() {
    try {
      const data = fs.readFileSync(DB_PATH, 'utf8');
      return JSON.parse(data);
    } catch (err) {
      return [];
    }
  }

  static writeUsers(users) {
    fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2));
  }

  static findUserByEmail(email) {
    if (!email || typeof email !== 'string') return null;
    const users = this.readUsers().filter(user => user && user.email && typeof user.email === 'string');
    return users.find(user => user.email === email);
  }

  static findUserById(id) {
    const users = this.readUsers();
    return users.find(user => user.id === id);
  }

  static createUser(email, password, firstName = '', lastName = '') {
    const users = this.readUsers();
    
    // Check if user already exists
    if (this.findUserByEmail(email)) {
      throw new Error('User already exists');
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const newUser = {
      id: uuidv4(),
      email,
      password: hashedPassword,
      firstName: firstName || '',
      lastName: lastName || '',
      profileImage: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    users.push(newUser);
    this.writeUsers(users);
    return newUser;
  }

  static updateUser(id, updateData) {
    const users = this.readUsers();
    const userIndex = users.findIndex(user => user.id === id);
    
    if (userIndex === -1) {
      throw new Error('User not found');
    }

    users[userIndex] = {
      ...users[userIndex],
      ...updateData,
      updatedAt: new Date().toISOString()
    };

    this.writeUsers(users);
    return users[userIndex];
  }

  static verifyPassword(plainPassword, hashedPassword) {
    return bcrypt.compareSync(plainPassword, hashedPassword);
  }

  static updatePassword(id, newPassword) {
    const user = this.findUserById(id);
    if (!user) {
      throw new Error('User not found');
    }

    const hashedPassword = bcrypt.hashSync(newPassword, 10);
    return this.updateUser(id, { password: hashedPassword });
  }
}

module.exports = Database;
