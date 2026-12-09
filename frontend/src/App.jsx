
import { Routes, Route } from "react-router-dom";

import Navbar from "./component/Navbar";
import Parent from "./component/Parent";
import Counter from "./component/Counter";
import Course from "./component/Course";
import CourseDetails from "./component/CourseDetails";
import Student from "./component/Student";


import Home from "./pages/Home";
import About from "./pages/About";
import Service from "./pages/Service";
import Contact from "./pages/Contact";
import SocketEg from "./pages/SocketEg";

import Login from "./Auth/Login";
import Effect from "./Hooks/Effect";
import FetchApi from "./Hooks/FetchApi";
import Reducer from "./Hooks/Reducer";
import Dashboard from "./component/Dashboard";
import StudentDetails from "./component/StudentDetails";
import User from "./component/User";
import NotFound from "./pages/NotFound";
import ErrorBoundary from "./component/ErrorBoundary"
import Todo from "./component/Todo"
import TodoApi from "./component/TodoApi"
import FileUpload from './pages/FileUpload'
import AIChat from './pages/AIChat'

const App = () => {
  return (
    <>
      {/* <Navbar /> */}

      <Routes>

        {/* Default Route */}
        <Route path="/" element={<Dashboard />} />

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<Dashboard />}>

          <Route path="home" element={<Home name="Athira" />} />

          <Route path="about" element={<About name="Athira" />} />

          <Route path="contact" element={<Contact />} />

          <Route path="service" element={
            <ErrorBoundary>
              <Service/>
            </ErrorBoundary>
            }> </Route>

          <Route path="state" element={<Counter />} />

          <Route path="effect" element={<Effect />} />

          <Route path="login" element={<Login />} />

          <Route path="userdata" element={<FetchApi />} />

          <Route path="props" element={<Parent />} />

          <Route path="reducer" element={<Reducer />} />

          <Route path='todo' element={<Todo />} />
          <Route path='todoapi' element={<TodoApi />} />
          <Route path='fileupload' element={<FileUpload />} />
          <Route path='aichat' element={<AIChat />} />




          <Route path="user" element={<User/>} />

          <Route path="socket" element={<SocketEg/>} />


          
      
          <Route path="course" element={<Course />} />

          <Route path="course/:id" element={<CourseDetails />} />

          {/* Student Route */}
          <Route path="student/:id" element={<Student />} />

        </Route>
        <Route path="/student" element={<Student />}>
  <Route path=":id" element={<StudentDetails />} />
</Route>
        <Route path="*" element={<NotFound/>}/>

      </Routes>
    </>
  );
};

export default App;
