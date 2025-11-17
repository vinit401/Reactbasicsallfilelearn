import React from "react";

const Filters = () => {
  const students = [
    { id: 1, name: "Vinit", marks: 85, subject: "Math" },
    { id: 2, name: "Sumit", marks: 45, subject: "Science" },
    { id: 3, name: "Rohit", marks: 72, subject: "English" },
    { id: 4, name: "Aman", marks: 33, subject: "Math" },
    { id: 5, name: "Kunal", marks: 90, subject: "Science" },
  ];

  const filterstudent = students.filter((data)=>data.marks >=50 && data.subject ==="Math")

  return (
     <div>
     {filterstudent.map((students)=>(
          <div key={students.id}>
               <h1>name:{students.name},marks:{students.marks},subject:{students.subject}</h1>
          </div>
     ))}

          
     </div>
  )
};

export default Filters;
