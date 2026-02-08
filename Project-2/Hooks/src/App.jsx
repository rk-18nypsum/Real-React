import { useState } from "react";

import "./App.css";

function App() {
  const [countera, setCountera] = useState(15);
  const [counterr, setCounterr] = useState(15);
  // let co unter = 25;
  let addValue = () => {
    console.log("clicked", countera);
    if (countera == 20) {
      setCountera(countera);
    } else setCountera(countera + 1);
  };
  let removeValue = () => {
    console.log("clicked ", counterr);
    if (counterr == 0) {
      setCounterr(counterr);
    } else setCounterr(counterr - 1);
  };
  return (
    <>
      <h1> Me♥️ and react</h1>
      <h2>counter value :{addValue}</h2>
      <button onClick={addValue}>Add value {countera}</button>
      <button onClick={removeValue}>Remove value {counterr}</button>
    </>
  );
}

export default App;
