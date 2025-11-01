import React from "react";
import FormHandling from "./components/FormHandling";
import Form from "./components/Form";
import Button from "./components/Button";
import Cards from "./components/Cards";
import ParentProp from "./components/ParentProp";
import ToggleTheme from "./components/ToggleTheme";
import Counters from "./components/Counters";

import ToggleText from "./components/ToggleText";
const App = () => {
  const onDataChange = (e) => {
    alert("Calling from app js file");
  };

  return (
    <div>
      {/* <FormHandling /> */}
      {/* <Form /> */}
      {/* <Button name="payment button" value="Dummy payment text" />
      <Button name="Cart button" value="Dummy cart value" /> */}

      {/* <Cards>
        <h3> This is card title</h3>
        <p>This is card text data</p>
        <p>Card footer data</p>
      </Cards>

      <Cards>
        <h3> This is Other card title</h3>
        <p>This is Other card text data</p>
        <p>Card footer data</p>
      </Cards> */}

      {/* <ParentProp onDataChange={onDataChange} /> */}
      <Counters />
      <ToggleText />
      <ToggleTheme />
    </div>
  );
};

export default App;
