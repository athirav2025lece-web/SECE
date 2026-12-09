import { Link, useParams } from "react-router-dom";

const students = [
  { SId: 1, StudentName: "Aishu", Email: "aishu@example.com" },
  { SId: 2, StudentName: "Athira", Email: "athira@example.com" },
  { SId: 3, StudentName: "Kamal", Email: "kamal@example.com" },
];

const StudentDetails = () => {
  const { id } = useParams();

  const selectedStudents = students.filter(
    (student) => String(student.SId) === id
  );

  if (selectedStudents.length === 0) {
    return <p>Student not found.</p>;
  }

  return (
    <section>
      {selectedStudents.map((student) => (
        <div key={student.SId}>
          <h2>{student.StudentName}</h2>
          <p>Student ID: {student.SId}</p>
          <p>Email: {student.Email}</p>
          <Link to="/student">Back to students</Link>
        </div>
      ))}
    </section>
  );
};

export default StudentDetails;