import React from 'react'

const Service = () => {
  const message = null
  return (
    <div>{message.map(n =>{
      <p>{n}</p>
    })}</div>
  )
}

export default Service