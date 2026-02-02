import React from "react";

export default function ProductContainer({
  item,
  name,
  handleToggleFlag,
  increment,
  decrement,
  changeStyle,
}) {
  return (
    <div>
      <h4>{name}</h4>
      <p>{item}</p>
      <button
        onClick={handleToggleFlag}
        style={{
          backgroundColor: changeStyle ? "black" : "green",
          color: changeStyle ? "red" : "black",
        }}
      >
        add to cart
      </button>
      <button onClick={increment}>increment</button>
      <button onClick={decrement}>decrement</button>
    </div>
  );
}

// you can move props around  from parent to children
//APP -> product -> ProductContainer
