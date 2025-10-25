import React from "react";

export default function Die(props) {

  return (
    <div>
      <button
        onClick={()=>props.hold(props.id)}
        style={{ backgroundColor: props.isHeld ? "#59E391" : "wheat" }}
      >
        {props.value}
      </button>
    </div>
  );
}
