import { useEffect, useState } from "react";
import ProductContainer from "./ProductContainer";

export default function Product({ productData, name }) {
  // console.log(productData);
  const [flag, setFlag] = useState(false);
  const [count, setCount] = useState(0);    //initial state can be anything
  const[changeStyle,setChangeStyle] = useState(false);

  function handleToggleFlag() {
    setFlag(!flag);
  }

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  //change the button styling once the count is 5
  useEffect(()=>{

  if(count === 5){
    setChangeStyle(true);
  }
  },[count]);  //dependency array keeps track of the changes and act upon that change
  //only runs on page load if dependency arr is empty.



  const showItem = flag ? <h1>Item </h1> : <h1>Nothing</h1>;

  return (
    <div>
      <h1>Hello, {name}</h1>
      <h2>{showItem}</h2>
      <h1>{count}</h1>

      {productData.map((p, i) => (
        <ProductContainer
          item={p}
          key={i}
          name={name}
          handleToggleFlag={handleToggleFlag}
          increment={increment}
          decrement={decrement}
          changeStyle={changeStyle}
        />
      ))}
    </div>
  );
}   


// dom tree
// App -> Product -> ProductContainer
// you can move the state from parent to children.
