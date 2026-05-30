import React, { useState } from "react";
import Student from "./Student";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>My First React Application</h1>

      <Student
        name="Rojee"
        course="MERN Stack Development"
      />

      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>
    </div>
  );
}

export default App;