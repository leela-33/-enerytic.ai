const db = require("../database")

const getAllCourses = callback => {
  db.all("SELECT * FROM courses", [], callback)
}

const getCourseById = (id, callback) => {
  db.get("SELECT * FROM courses WHERE id = ?", [id], callback)
}

const createCourse = (course, callback) => {
  const { course_name, description, instructor } = course
  db.run(
    "INSERT INTO courses (course_name, description, instructor) VALUES (?, ?, ?)",
    [course_name, description, instructor],
    callback
  )
}

const updateCourse = (id, course, callback) => {
  const { course_name, description, instructor } = course
  db.run(
    "UPDATE courses SET course_name=?, description=?, instructor=? WHERE id=?",
    [course_name, description, instructor, id],
    callback
  )
}

const deleteCourse = (id, callback) => {
  db.run("DELETE FROM courses WHERE id=?", [id], callback)
}

module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
}
