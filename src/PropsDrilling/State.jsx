import React from 'react'
import District from './District'

const State = ({money}) => {
  return (
    <div>
      <h1>THIS IS A STATE FILE </h1>
      <District money={money}/>
    </div>
  )
}

export default State
