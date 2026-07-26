import React, { useState } from "react";

import FoodItems from "./components/foodItems";
import ErrorMsg from "./components/errorMsg";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Container from "./components/Container";
import FoodInput from "./components/FoodInput";
//import { useState } from "react";

function App() {
  //let foodItems=[];
  //let foodItems =["Dal-Sabzi", "Vegetable", "Milk", "Roti" ,"Salad"];

  // let textStateArr = useState("Food Item Entered by User");
  // let textToShow = textStateArr[0];
  // let setTextState = textStateArr[1];

  // let [textToShow, setTextState] = useState();
  let [foodItems, setFoodItems] = useState([]);

  //console.log(`Current value if textState:${textToShow}`);
  //let textShow ="Food Item Entered by User";

  const onKeyDown = (event) => {
    if(event.key === "Enter") {
      let newFoodItem = event.target.value;
      event.target.value = "";
      let newItems =[...foodItems, newFoodItem];
      setFoodItems(newItems);
      // console.log("Food value enered is " + newFoodItem);
    }
    // console.log(event.target.value);
    // setTextState (event.target.value);
  };

  // if (foodItems.length === 0)
  //   {
  //     return <h5>I am still hungry.</h5>
  //   }

  // let emptyMsg = foodItems.length ===0 ? <h5>I am still Hungry.</h5> : null;

  return (
    <>
    <Container>
      <h1 className="bp-heading">Healthy Food</h1>

      {/* {foodItems.length === 0 && <h5>I am still Hungry.</h5>} */}
      {/* {emptyMsg} */}
      {/* {foodItems.length === 0 ? <h5>I am still Hungry!</h5> : null} */}

    
    <FoodInput handleKeyDown={onKeyDown}></FoodInput>
    {/* <p>{textToShow}</p> */}
    <ErrorMsg items={foodItems}></ErrorMsg>
    <FoodItems items={foodItems}></FoodItems>
    </Container>  

    {/* <Container>
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Explicabo illum quasi sequi voluptatem vitae, maxime debitis sed qui id omnis iste quaerat eaque quia quod.
      </p>
    </Container> */}
    </>
  );
}
export default App;