import React, { useContext } from 'react'
import State from './State'
import Moneycontext from '../ContextApi/Moneycontext'

const Popple = () => {
  const data = useContext(Moneycontext);
  return (
    <div>
      <h1>THIS IS A PEOPPLE FILE....... Paisa = {data.money}</h1>
      <h2>name = {data.name}</h2>
    </div>
  )
}

export default Popple
