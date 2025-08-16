import "./App.css";
import Box from "./components/box";


function App() {
  return (
    <>
      {/* props are inputs passed into components passed from parents that renders that component */}
      <h2>this is stateless functional component</h2>
      <Box text='Hi, Salar'
      subtitle="HI react!"/>
    </>
  );
}

export default App;
