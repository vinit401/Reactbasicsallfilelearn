import React from 'react'

const Filter = () => {
  // const users = [
  //   { id: 1, name: "Vinit", age: 21 },
  //   { id: 2, name: "Sumit", age: 25 },
  //   { id: 3, name: "Rohit", age: 22 },
  //   { id: 4, name: "Aman", age: 23 },
  // ];

  const products = [
  { id: 1, name: "Laptop", price: 55000, inStock: true },
  { id: 2, name: "Mobile", price: 18000, inStock: false },
  { id: 3, name: "Headphones", price: 2000, inStock: true },
  { id: 4, name: "Smart Watch", price: 4500, inStock: true },
  { id: 5, name: "Camera", price: 35000, inStock: false },
  { id: 6, name: "Tablet", price: 25000, inStock: true },
];


  //filter user whose age is 22
  const filterdeuser = products.filter((user)=>user.price >10000 && user.inStock ===true);



  return (
    <div>
      <h2>User Above 22 year : -</h2>
      {filterdeuser.map((products)=>(
        <div key={products.id}>
          <h1>Name:{products.name},Price:{products.price}</h1>
        </div>

      ))}
      
    </div>
  )
}

export default Filter
