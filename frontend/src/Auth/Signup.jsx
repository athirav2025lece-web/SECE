
import React, { useState } from 'react'

function Signup() {

    const [message, setMessage] = useState('')

    const handleChange = (e) => {
        console.log(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const name = e.target.name.value
        const email = e.target.email.value
        const password = e.target.password.value
        const confirmPassword = e.target.confirmPassword.value

        if (email === "athira@gmail.com" && password === "12345") {
            setMessage("Password does not match")
        } 
        else {
            setMessage("Signup successful")
        }
    }

    return (
        <div>
            <form action="" onSubmit={handleSubmit}>

                <label>Name : </label>
                <input type="text" name="name" id="name" onChange={handleChange} />

                <br /><br />

                <label>Email : </label>
                <input type="email" name="email" id="email" onChange={handleChange} />

                <br /><br />

                <label>Password : </label>
                <input type="password" name="password" id="password" onChange={handleChange} />

                <br /><br />

                <label>Confirm Password : </label>
                <input type="password" name="confirmPassword" id="confirmPassword" onChange={handleChange} />

                <br /><br />

                <button type="submit">Signup</button>

                <br /><br />

                <h3>{message}</h3>

            </form>
        </div>
    )
}

export default Signup
