import React, { useState } from 'react'

const App = () => {
  const [actived,setActived]=useState(false)
  const buttonText=actived?'Active':'Inactive';
  function change(){
    setActived(!actived)
  }
  const [count,setCount]=useState(0)
  function Increase(){
    setCount(count=>count+1);
  }
  function Decrease(){
    setCount(count=>count-1);
  }
  
  return (
    <>
    <button onClick={change}>
      {buttonText}
    </button>
    <h5>{count}</h5>
    <button onClick={Increase}>+</button>
    <button onClick={Decrease}>-</button>
    

    </>
  )
}

export default App