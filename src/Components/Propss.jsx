import React from "react";

const Propss = ({ name, age, salery }) => {
  return (
    <div className="main">
      <div className="card">
        <div className="card1">
          <h1>Name: {name}</h1>
          <h2>Age: {age}</h2>
          <h3>Salary: {salery}</h3>
        </div>
      </div>
    </div>
  );
};

export default Propss;
