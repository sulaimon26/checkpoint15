import { useState } from "react";
import "./App.css";
import Profile from "./components/profile";
import Counter from "./components/counter";

function App() {
  const [user, setUser] = useState({
    name: "John Doe",
    age: 25,
  });

  return (
    <div className="app">
      <h1>React Debugging Checkpoint</h1>

      {/* BUG: missing age on purpose */}
   <Profile name={user.name} age={user.age} />

      <Counter />
    </div>
  );
}

export default App;
