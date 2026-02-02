import "./App.css";
import Product from "./components/Product";
import Users from "./components/users/users";

const productData = ["product1", "product2", "product3"];

function App() {
  return (
    <>  

      <Product productData={productData} name="fooDoo" />
      
      <Users/>

    </>
  );
}

export default App;
