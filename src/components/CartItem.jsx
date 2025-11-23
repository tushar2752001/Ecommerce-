import { use } from "react";
import { useDispatch, useSelector } from "react-redux";
import { remove } from "../redux/Slices/CounterSlice";
const CartItem = ({item}) => {

  const {cart}=useSelector((state)=>state);

  const dispath=useDispatch();


  function deletproduct(){
  dispath(remove(item.id));
  alert("hhshs");
  
     
  }
  return <div className="flex-col">
    <div>
      <div><h4>Category : <span>{item.category}</span></h4></div>
    </div>

     <div>
       <img src={item.image} className="h-[200px]"></img>
     </div>

     <div><h4>{'$'+ item.price}</h4></div>
     <button onClick={deletproduct}>Delete</button>
  </div>;
};

export default CartItem;
