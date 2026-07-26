import { useState }  from "react";
import Item from "./item";

const FoodItems = ({items}) => {
  let [activeItems, setActiveItems] = useState([]);
  //let FoodItems =["Dal", "Vegetable", "Milk", "Roti" ,"Salad"];

  let onBuyButton = (item, event) => {
    let newItems = [...activeItems, item];
    setActiveItems(newItems);
  };

  return(
     <ul className="list-group">
        {items.map((item) =>(
         <Item key={item} foodItems={item} 
         bought ={activeItems.includes(item)}
         handleBuyButton ={(event) => onBuyButton(item, event)}></Item>
        ))}
        </ul>
  );
};
export default FoodItems;