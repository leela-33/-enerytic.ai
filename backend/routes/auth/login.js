const express = require("express")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const { body, validationResult } = require("express-validator")
const { findUserByEmail } = require("../../models/user")

const router = express.Router()
const SECRET_KEY = "SECRET123"

router.post(
  "/login",
  [body("email").isEmail(), body("password").notEmpty()],
  (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const { email, password } = req.body

    findUserByEmail(email, async (err, user) => {
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" })
      }

      const isMatch = await bcrypt.compare(password, user.password)
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" })
      }

      const token = jwt.sign({ id: user.id }, SECRET_KEY, { expiresIn: "1h" })

      res.json({ token })
    })
  }
)

module.exports = router
