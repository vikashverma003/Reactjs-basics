import React from "react";

const ParentProp = ({ onDataChange }) => {
  return (
    <div>
      <button type="button" onClick={onDataChange}>
        Parent Prop button
      </button>
    </div>
  );
};

export default ParentProp;
