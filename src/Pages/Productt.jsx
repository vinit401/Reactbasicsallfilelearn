import React from "react";
import { Link } from "react-router-dom";

const Productt = () => {
  
  const courses = [
    { id: 1, courseName: "React Basics", price: 499 },
    { id: 2, courseName: "Advanced React", price: 999 },
    { id: 3, courseName: "React with Redux", price: 799 },
    { id: 4, courseName: "React & TypeScript", price: 1099 },
  ];

  return (
  <div>
    <ul>
      {courses.map((data)=>{
        return(
        <div key={data.id}>
          <li><Link to={`/course/${data.id}`}>{data.courseName}</Link></li>
        </div>
        )
      })}
    </ul>
      
  </div>
  )
};

export default Productt;
