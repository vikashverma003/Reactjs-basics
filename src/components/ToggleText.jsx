import React, { useState } from "react";

const ToggleText = () => {
  const [text, setText] = useState(false);
  return (
    <div>
      <p>
        toggling the text{" "}
        {text ? <span>Text is here</span> : <span>No text condn</span>}
      </p>

      <button onClick={() => setText(!text)}>Toogle button</button>
    </div>
  );
};

export default ToggleText;
