
import { useParams } from "react-router-dom";

const CourseDetails = () => {

    const { id } = useParams();

    console.log(typeof id);

    const courses = [
        {
            CId: 1,
            CourseName: "JavaScript",
            description: "Programming Language"
        },
        {
            CId: 2,
            CourseName: "MERN",
            description: "FullStack"
        },
        {
            CId: 3,
            CourseName: "Java",
            description: "Programming Language"
        }
    ];

    const course = courses.filter(
        (course) => Number(id) === course.CId
    );

    return (
        <div>
            {course.map((c) => (
                <div key={c.CId}>
                    <h1>Course Detail of {id}</h1>
                    <p>Course Name: {c.CourseName}</p>
                    <p>Description: {c.description}</p>
                </div>
            ))}
        </div>
    );
};

export default CourseDetails;
