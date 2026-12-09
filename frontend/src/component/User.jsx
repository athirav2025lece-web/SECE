import axios from 'axios';
import React, { useEffect,useState } from "react";


const User = () => {
    const [users,setUsers]=useState([]);
    const fetchData = async()=>{
        const res =await axios.get("https://jsonplaceholder.typicode.com/users")

        setUsers(res.data);
    }
    useEffect(()=>{
        fetchData();

    },[])
    
    return (
        <div>
            <u1>
                {users.map((user)=>(
                    <li key={user.id}>Name : {user.name}</li>
                ))}
            </u1>
        </div>


    )
}
export default User
