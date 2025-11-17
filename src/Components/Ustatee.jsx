import React, { useState } from "react";

const Ustatee = () => {
  const [count, setcount] = useState(0);

  //INCREMENT HOGA ISSE 
  function increment() {
    setcount(count + 1);
  }


  //DECREME NT HOGA ISSE 
  function decrement(){
    setcount(count-1)
  }
  return (
    <div>
      <h2>{count}</h2>
      <button className="btn" onClick={increment}>
        clik
      </button>
      <button className="btn" onClick={decrement}>clik</button>
    </div>
  );
};

export default Ustatee;
