import { Routes, Route } from "react-router-dom";
import Signin from "./Signin";
import Signup from "./Signup";
import Home from "./Home";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/home" element={<Home />} />
    </Routes>
  );
}

export default App;
