const express = require("express")
const cors = require("cors")

const registerRoute = require("./routes/auth/register")
const loginRoute = require("./routes/auth/login")
const courseRoutes = require("./routes/courses")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api", registerRoute)
app.use("/api", loginRoute)
app.use("/api", courseRoutes)

app.listen(5000, () => {
  console.log("Server running on port 5000")
})
