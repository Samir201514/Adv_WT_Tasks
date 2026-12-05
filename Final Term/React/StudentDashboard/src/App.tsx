import "./App.css";
import CourseTag from "./Components/CourseTag";
import DashboardHeader from "./Components/DashboardHeader";
import StatBadge from "./Components/StatBadge";
import StudentCard from "./Components/StudentCard";

function App() {
  return (
    <>
      <DashboardHeader />
      <StudentCard
        name="ARAFAT"
        id="23-3"
        avatar="https://images.unsplash.com/vector-1740737650825-1ce4f5377085?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        gpa={3.61}
        major="Software Engineering"
      />
      <br />

      <StudentCard
        name="MD.RAHMAN"
        id="23-55488-3"
        avatar="https://plus.unsplash.com/premium_vector-1682269287900-d96e9a6c188b?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        gpa={3.62}
        major="Information System"
      />
      <br />

      <StudentCard
        name="SAMIR"
        id="55488"
        avatar="https://plus.unsplash.com/premium_vector-1727956885330-0b80b9df0fc7?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        gpa={3.63}
        major="Software Engineering"
      />
      <br />

      <StudentCard
        name="MD. ARS"
        id="23554883"
        avatar="https://plus.unsplash.com/premium_vector-1721637089626-4a94b07ec3d6?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        gpa={3.64}
        major="Information System"
      />
      <br />

      <CourseTag />
      <StatBadge />
    </>
  );
}

export default App;
