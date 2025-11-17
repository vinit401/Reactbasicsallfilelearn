import React from "react";
import Moneycontext from "./Moneycontext";

function MoneyState(props) {
  const money = 1000;
  const name = "vinyak";
  return (
    <div>
      <Moneycontext.Provider
        value={{
          money,
          name,

        }}
      >
        {props.children}
      </Moneycontext.Provider>
    </div>
  );
}

export default MoneyState;
