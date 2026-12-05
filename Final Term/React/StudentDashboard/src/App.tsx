import "./App.css";
import CourseTag from "./Components/CourseTag";
import DashboardHeader from "./Components/DashboardHeader";
import StatBadge from "./Components/StatBadge";
import StudentCard from "./Components/StudentCard";

function App() {
  return (
    <>
      <DashboardHeader />
      <StudentCard />
      <CourseTag />
      <StatBadge />
    </>
  );
}

export default App;
