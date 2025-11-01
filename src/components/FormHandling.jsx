import React, { useState } from "react";

const FormHandling = () => {
  const [inputs, setInput] = useState({
    firstname: "",
    tomato: "",
    onion: "",
  });

  const handleChange = (e) => {
    const target = e.target;
    console.log(target.type);
    const value = target.type === "checkbox" ? target.checked : target.value;
    const name = target.name;

    setInput((inputs) => {
      return {
        ...inputs,
        [name]: value,
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted");
    console.log(inputs);
  };

  return (
    <div>
      {" "}
      <form onSubmit={handleSubmit}>
        <label>
          My name is:
          <input
            type="text"
            name="firstname"
            value={inputs.firstname}
            onChange={handleChange}
          />
        </label>

        <p>I want a burger with:</p>
        <label>
          Tomato:
          <input
            type="checkbox"
            name="tomato"
            checked={inputs.tomato}
            onChange={handleChange}
          />
        </label>
        <label>
          Onion:
          <input
            type="checkbox"
            name="onion"
            checked={inputs.onion}
            onChange={handleChange}
          />
        </label>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default FormHandling;
