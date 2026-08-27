import Course from "./Course"
import { courses } from "./data/courses"

function CourseList() {
  return (
    <div className="course">
      {
        courses.map((course) => (
          <Course
            key={course.id}
            title={course.title}
            des={course.description}
            image={course.image_url}
            price={course.price}
            soldOut={course.soldOut}
          />
          ))
      }
    </div>
  )
}

export default CourseList