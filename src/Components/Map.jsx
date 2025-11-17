import React from 'react'

const Map = () => {
  const users = [
  { id: 1, name: "Vinit", city: "Mumbai", age: 21 },
  { id: 2, name: "Sumit", city: "Pune", age: 25 },
  { id: 3, name: "Rohit", city: "Delhi", age: 22 },
  { id: 4, name: "Aman", city: "Indore", age: 23 },
  { id: 5, name: "Kunal", city: "Nagpur", age: 26 },
];


  return (
    <div>
      {users.map((data)=>{
        return(
          <div key={data.id}>
            <h1> ID:{data.id},Name:{data.name},City:{data.city},Age:{data.age}</h1>
            {/* <h2>Name:{data.name},City:{data.city},Age:{data.age}</h2> */}
            {/* <h3>Name:{data.name},City:{data.city},Age:{data.age}</h3> */}
          </div>
        )
      })}
      
    </div>
  )
}

export default Map
