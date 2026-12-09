import React from 'react'
import { useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0)

    const handleIncrement = () =>{
      setCount(count => count+1);
      setCount(count => count+1);
      setCount(count => count+1);
    }
    
  return (
    <div>
      <p>Count: {count}</p>
       <button onClick={() => setCount(count - 1)}>Decrement</button> 
       <button onClick={() => setCount(0)}>Reset</button> 
      <button onClick={handleIncrement}>Increment</button>
    </div>
  )
}
export default Counter
