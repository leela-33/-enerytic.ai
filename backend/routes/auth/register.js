const express = require("express")
const bcrypt = require("bcrypt")
const { body, validationResult } = require("express-validator")
const { createUser, findUserByEmail } = require("../../models/user")

const router = express.Router()

router.post(
  "/register",
  [
    body("name").notEmpty(),
    body("email").isEmail(),
    body("password").isLength({ min: 6 }),
  ],
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const { name, email, password } = req.body

    findUserByEmail(email, async (err, user) => {
      if (user) {
        return res.status(400).json({ message: "Email already exists" })
      }

      const hashedPassword = await bcrypt.hash(password, 10)

      createUser(name, email, hashedPassword, err => {
        if (err) {
          return res.status(500).json({ message: "User registration failed" })
        }
        res.status(201).json({ message: "User registered successfully" })
      })
    })
  }
)

module.exports = router
