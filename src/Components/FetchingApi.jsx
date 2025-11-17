import React, { useEffect, useState } from "react";

const FetchingApi = () => {
  const [apidata, setapidata] = useState([0]);

  useEffect(() => {
    const fetchData = async () => {
      const api = await fetch("https://fakestoreapi.com/products");
      const data = await api.json();
      setapidata(data);
      console.log(data);
    };
    fetchData();
  }, []);

  return (
    <div>
      {apidata.map((item) => {
        return (
          <div
            key={item.id}
            style={{
              border: "2px solid black",
              margin: "20px",
              padding: "20px",
            }}
          >
            <h2>{item.title}</h2>
            <img
              src={item.image}
              alt={item.title}
              style={{ width: "100px", height: "100px" }}
            />
            <h3>Price: ${item.price}</h3>
            <p>{item.description}</p>
          </div>
        );
      })}
    </div>
  );
};

export default FetchingApi;
