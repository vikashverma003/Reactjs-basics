import React, { useState } from "react";

const ToggleTheme = () => {
  const [isDark, setIsDark] = useState(false);
  const changeTheme = (e) => {
    setIsDark(!isDark);
  };

  //! Step:3 Define styles
  const lightStyle = {
    backgroundColor: "#f9f9f9",
    color: "#333",
    padding: "50px",
    textAlign: "center",
    minHeight: "100vh",
  };
  const darkStyle = {
    backgroundColor: "#1a1a1a",
    color: "#f9f9f9",
    padding: "50px",
    textAlign: "center",
    minHeight: "100vh",
  };

  return (
    <div style={isDark ? darkStyle : lightStyle}>
      <button type="button" onClick={changeTheme}>
        Change theme
      </button>
    </div>
  );
};

export default ToggleTheme;
