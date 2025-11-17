import React, { useEffect, useState } from "react";

const Useeffectt = () => {

  const [count, setcount] = useState(0);


  const plus = () => {
    setcount(count + 1);
  };


  const minus = () => {
    setcount(count - 1);
  };


  useEffect(() => {
    console.log("useeeffect is leraning");
  }, [count]);


  return (
    <div>
      <h1>{count}</h1>
      <button className="btn" onClick={plus}>
        +
      </button>


      <button className="btn" onClick={minus}>
        -
      </button>
    </div>
  );
};

export default Useeffectt;
