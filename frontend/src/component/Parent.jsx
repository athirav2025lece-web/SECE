import React from 'react'
import Child from './Child'
const Parent = () => {
  return (
    <div>
        <Child name="athira"
        email = "athira@gmail.com"
        mobileno= {9788815557}
        mark = {[98,87,96,80,90]}
        dept = {{
            PL : "JavaScript",
            Stack : "MERN"
        }}
        isActive = {true}
        />
        <Child name="Aruj" 
        email="Aruj@example.com"
        mobileno = {1234567890}
        mark = {[98,98,97,90,866]}
        dept = {{
            PL : "JavaScript",
            Stack : "MERN"
        }}
        isActive = {false}
        />
    </div>
  )
}

export default Parent