const express = require("express")
const authenticate = require("../middleware/authMiddleware")
const courseModel = require("../models/course")

const router = express.Router()

router.get("/courses", authenticate, (req, res) => {
  courseModel.getAllCourses((err, rows) => {
    res.json(rows)
  })
})

router.get("/course/:id", authenticate, (req, res) => {
  courseModel.getCourseById(req.params.id, (err, row) => {
    res.json(row)
  })
})

router.post("/courses", authenticate, (req, res) => {
  courseModel.createCourse(req.body, () => {
    res.status(201).json({ message: "Course created" })
  })
})

router.put("/course/:id", authenticate, (req, res) => {
  courseModel.updateCourse(req.params.id, req.body, () => {
    res.json({ message: "Course updated" })
  })
})

router.delete("/course/:id", authenticate, (req, res) => {
  courseModel.deleteCourse(req.params.id, () => {
    res.json({ message: "Course deleted" })
  })
})

module.exports = router
