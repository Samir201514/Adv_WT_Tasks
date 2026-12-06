import type ICourse from "../interfaces/course";

export default function CourseTag({ courseName, color }: ICourse) {
  return (
    <span className="courseTag" style={{ backgroundColor: color }}>
      {courseName}
    </span>
  );
}
