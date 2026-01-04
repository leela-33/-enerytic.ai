const db = require("../database")

const createUser = (name, email, password, callback) => {
  const query = `
    INSERT INTO users (name, email, password)
    VALUES (?, ?, ?)
  `
  db.run(query, [name, email, password], callback)
}

const findUserByEmail = (email, callback) => {
  const query = `SELECT * FROM users WHERE email = ?`
  db.get(query, [email], callback)
}

module.exports = { createUser, findUserByEmail }
