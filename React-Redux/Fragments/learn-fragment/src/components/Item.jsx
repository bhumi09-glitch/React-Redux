import styles from"./Item.module.css";

const Item = ({foodItems, bought,  handleBuyButton}) => {
  //let {foodItem} =props;
  // const handleBuyButtonClicked =(event) => {
  //   console.log (event);
  //   console.log(`$(foodItem) being bought`);
  // }

 return (
 <li className={`${styles['bp-item']}
  list-group-item ${bought && "active"}`}>
    <span className={styles['bp-span']}>{foodItems}</span>
    <button className={`${styles.button} btn btn-info`} onClick={handleBuyButton}>Buy</button>
        </li>
 );
};
export default Item;