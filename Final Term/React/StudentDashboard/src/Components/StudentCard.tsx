import type IStudent from "../interfaces/student";
import CourseTag from "./CourseTag";

export default function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  enrolledCourses,
}: IStudent) {
  return (
    <>
      <div className="studentCard">
        <h2> Student Card </h2>
        <p>
          <img src={avatar} width="50px" />
        </p>
        <p> Name : {name}</p>
        <p> Id : {id}</p>
        <p> GPA : {gpa}</p>
        <p> Major : {major}</p>

        <div>
          <h4> Enrolled Courses </h4>
          {enrolledCourses.map((c, index) => (
            <CourseTag key={index} courseName={c.courseName} color={c.color} />
          ))}
        </div>
      </div>
    </>
  );
}
