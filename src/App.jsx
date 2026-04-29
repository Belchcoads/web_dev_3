import { useState } from "react";
import Header from "./components/Header";
import AddStudentForm from "./components/AddStudentForm";
import StudentTable from "./components/StudentTable";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Aman", score: 78 },
    { id: 2, name: "Riya", score: 45 },
    { id: 3, name: "Jack", score: 23 },
    { id: 4, name: "Nia", score: 66 },
  ]);

  const totalStudents = students.length;
  const passedStudents = students.filter(s => s.score >= 40).length;
  const averageScore =
    students.reduce((sum, s) => sum + s.score, 0) / totalStudents || 0;

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <Header />

      <AddStudentForm students={students} setStudents={setStudents} />

      <div style={{ display: "flex", justifyContent: "center", gap: "20px", margin: "20px" }}>
        <div>
          <p>Total Students</p>
          <h2>{totalStudents}</h2>
        </div>

        <div>
          <p>Passed</p>
          <h2>{passedStudents}</h2>
        </div>

        <div>
          <p>Average</p>
          <h2>{averageScore.toFixed(1)}</h2>
        </div>
      </div>

      <StudentTable students={students} setStudents={setStudents} />
    </div>
  );
}

export default App;