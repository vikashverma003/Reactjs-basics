import React from "react";

const Cards = ({ children }) => {
  return (
    <div style={{ backgroundColor: "green", textAlign: "center" }}>
      {" "}
      {children}{" "}
    </div>
  );
};

export default Cards;
