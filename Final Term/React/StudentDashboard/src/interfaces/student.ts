import type ICourse from "./course";

export default interface IStudent {
  name: string;
  id: string;
  avatar: string;
  gpa: number;
  major: string;
  enrolledCourses: ICourse[];
}
