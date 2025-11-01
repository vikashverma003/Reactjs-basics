import React from "react";

const Button = ({ name, value }) => {
  return (
    <div>
      <h3>This is heading value {value}</h3>
      <button type="button"> Click me {name}</button>
    </div>
  );
};

export default Button;
