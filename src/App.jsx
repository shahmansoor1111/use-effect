import React, { use, useEffect, useState } from 'react'


const App = () => {
  const[count,setcount] = useState(0)
  const[time,setime] = useState(0)
  useEffect (() =>{
   
    const timer = setInterval(() => {
       setime(prev => prev +1)
      
      
    }, 500);
    return () => clearInterval(timer)
  },[])
  
  
  function check() {
    setcount(count+1)
  }
  useEffect(() => {
    alert("har render par chalyga")
  },[])
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={check}>click me !</button>
      <h1>{time}</h1>
    </div>
  )
}

export default App
