import { useState } from "react";

function StudentRow({ student, index, students, setStudents }) {
  const [newScore, setNewScore] = useState(student.score);

  const handleUpdate = () => {
    const updated = [...students];
    updated[index].score = Number(newScore);
    setStudents(updated);
  };

  const isPass = student.score >= 40;

  return (
    <tr>
      <td>{student.name}</td>

      <td style={{ color: "orange", fontWeight: "bold" }}>
        {student.score}
      </td>

      <td style={{ color: isPass ? "green" : "red" }}>
        {isPass ? "Pass ✅" : "Fail ❌"}
      </td>

      <td>
        <input
          type="number"
          value={newScore}
          onChange={(e) => setNewScore(e.target.value)}
        />
        <button onClick={handleUpdate}>Update</button>
      </td>
    </tr>
  );
}

export default StudentRow;