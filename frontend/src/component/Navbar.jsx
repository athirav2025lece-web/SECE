
import React from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <div>
            <ul className="nav">

                <h1 className="heading">Frontend</h1>

                <li className="list">
                    <Link to="/dashboard/home">Home</Link>
                </li>

                <li className="list">
                    <Link to="/dashboard/about">About</Link>
                </li>

                <li className="list">
                    <Link to="/dashboard/contact">Contact</Link>
                </li>

                <li className="list">
                    <Link to="/dashboard/service">Service</Link>
                </li>

                <li className="list">
                    <Link to="/dashboard/state">State</Link>
                </li>

                <li className="list">
                    <Link to="/dashboard/effect">Effect</Link>
                </li>

                <li className="list">
                    <Link to="/dashboard/props">Props</Link>
                </li>

                <li className="list">
                    <Link to="/dashboard/reducer">Reducer</Link>
                
                </li>
                <li className="list">
                    <Link to="/dashboard/user">User</Link>
                </li>

                <li className="list">
                    <Link to="/dashboard/course">Course</Link>
                </li>

                <li className="list">
                    <Link to="/dashboard/login">Login</Link>
                </li>

                <li className="list">
                    <Link to="/dashboard/student/1">Student</Link>
                </li>
                <li className="list">
                    <Link to="/dashboard/todo">Todo</Link>
                </li>
                <li className="list">
                    <Link to="/dashboard/todoapi">TodoWithApi</Link>
                </li>
                 <li className="list">
                    <Link to="/dashboard/fileupload">File Upload</Link>
                </li>
                <li className="list">
                    <Link to="/dashboard/aichat">AIChat</Link>
                </li>
                <li className="list">
                    <Link to="/dashboard/socket">SocketEg</Link>
                </li>




            </ul>
        </div>
    );
};

export default Navbar;
