import React, { useState } from "react";

const oldApp = () => {
  // const [actived,setActived]=useState(false)
  // const buttonText=actived?'Active':'Inactive';
  // function change(){
  //   setActived(!actived)
  // }
  // const [count,setCount]=useState(0)
  // function Increase(){
  //   setCount(count=>count+1);
  // }
  // function Decrease(){
  //   setCount(count=>count-1);
  // }
  // function handleReset(){
  //   setCount(0);
  // }
  const [address, setAddress] = useState({
    city: "",
    country: "",
  });
  function handleCity(event) {
    setAddress({
      
    ...address,city: event.target.value,
    })
  }
  function handleCountry(event) {
    setAddress({
      ...address,country: event.target.value,
    });
  }

  return (
    <>
      {/* <button onClick={change}>
      {buttonText}
    </button>
    <h5>{count}</h5>
    <button onClick={Increase}>+</button>
    <button onClick={Decrease}>-</button>
    <button onClick={handleReset}>Reset</button> */}

      <form>
        <div>
          <input
            type="text"
            placeholder="city"
            value={address.city}
            onChange={handleCity}
          />
          <input
            type="text"
            placeholder="country"
            value={address.country}
            onChange={handleCountry}
          />
        </div>
        <div>you live in {`${address.city}, ${address.country}`}</div>
      </form>
    </>
  );
};

export default oldApp;
