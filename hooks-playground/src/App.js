import { useState } from "react";
function App() {
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  function handleCity(e) {
    setCity(e.target.value)
  }
  function handleCountry(e) {
    setCountry(e.target.value)
  }
  return (
    <>
      <h2>input fields</h2>
      <input
        type="text"
        value={city}
        onChange={handleCity}
        placeholder="city"
      />
      <input
        type="text"
        value={country}
        onChange={handleCountry}
        placeholder="country"
      />
      <div>
        you live {city} {country}
      </div>
    </>
  );
}
export default App;
