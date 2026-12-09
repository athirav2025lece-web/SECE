
import { Link, Outlet } from "react-router-dom";

const students = [
  { SId: 1, StudentName: "Aishu", Email: "aishu@example.com" },
  { SId: 2, StudentName: "Athira", Email: "athira@example.com" },
  { SId: 3, StudentName: "Kamal", Email: "kamal@example.com" },
];

const Student = () => {
  return (
    <main>
      <h1>Students</h1>

      <ul>
        {students.map((student) => (
          <li key={student.SId}>
            <Link to={`/student/${student.SId}`}>{student.StudentName}</Link>
          </li>
        ))}
      </ul>

      <Outlet />
    </main>
  );
};

export default Student;