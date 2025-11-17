import React from "react";
import "./App.css";

import Propss from "./Components/Propss";
import Ustatee from "./Components/Ustatee";
import Map from "./Components/Map";
import Filter from "./Components/Filter";
import Filters from "./Components/Filters";
import Useeffectt from "./Components/Useeffectt";
import FetchingApi from "./Components/FetchingApi";
import Formhandle from "./Components/Formhandle";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import Productt from "./Pages/Productt";
import About from "./Pages/About";
import Team from "./Pages/Team";
import Course_detail from "./Pages/Course_detail";
import Indian from "./PropsDrilling/Indian";


const App = () => {
  const money = 5000;
  return (
    <div>
      {/* <Propss name="vinit" age="21" salery={50000}/>
    <Propss name="sumit" age="51" salery={60000}/> */}
      {/* <Ustatee/> */}
      {/* <Map/> */}

      {/* <Filters/> */}
      {/* <Useeffectt/> */}
      {/* <FetchingApi/> */}
      {/* <Formhandle/> */}

      {/* REACT - ROUTER - DOM */}

      <Router>
        <Routes>
          <Route path="/" element={<Indian money={money}/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/team" element={<Team/>}/>

          <Route path="/course" element={<Productt/>}/>
          <Route path="/course/:id" element={<Course_detail/>}/>

        </Routes>
      </Router>
    </div>
  );
};

export default App;
