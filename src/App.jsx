
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Agence from "./Pages/Agence";
import Projects from "./Pages/Projects";
import Navbar from "./Components/Navigation/Navbar";
import FullScreenNav from "./Components/Navigation/FullScreenNav";
const App = () => {
  
  return (
    <div>
      <Navbar />
      <FullScreenNav />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agence" element={<Agence />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </div>
  );
};

export default App;
