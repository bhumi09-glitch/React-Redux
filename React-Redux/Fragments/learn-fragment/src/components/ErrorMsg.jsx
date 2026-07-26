const ErrorMsg = ({items}) => {
  //let FoodItems =["Dal", "Vegetable", "Milk", "Roti" ,"Salad"];

  return <>
  {items.length === 0 && <h5>I am still Hungry.</h5>}
</>
};
export default ErrorMsg;