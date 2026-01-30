import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </>
  );
}

export default App;
