import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductList = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [products, setProducts] = useState(null);
  const apiUrl = "https://fakestoreapi.com/products";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = axios.get(apiUrl);
        // const getData = await response;
        // console.log(getData);

        setProducts((await response).data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p>Loading products</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: "1rem",
      }}
    >
      {products.map((product) => {
        return (
          <div
            key={product.id}
            style={{ border: "1px solid #ddd", padding: "1rem" }}
          >
            <img
              style={{ height: "150px", objectFit: "contain" }}
              src={product.image}
              alt={product.title}
            />
            <h3>{product.title}</h3>
            <h4>${product.price}</h4>
            <p>{product.description}</p>
          </div>
        );
      })}
    </div>
  );

  /*const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        setData(response.data);
      })
      .catch((err) => {
        setError(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading data...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1>Fetched Data:</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  ); */
};

export default ProductList;
