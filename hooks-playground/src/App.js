import React, { useState } from 'react'

const App = () => {
  const [actived,setActived]=useState(false)
  const buttonText=actived?'Active':'Inactive';
  function change(){
    setActived(!actived)
  }
  return (
    <>
    <button onClick={change}>
      {buttonText}
    </button>
    </>
  )
}

export default App