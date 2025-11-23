import { use } from "react";
import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";

const Cart = () => {
  const {cart}=useSelector((state)=>state);
  
  return <div>
    {
      cart.length > 0 ? (
        <div> 
           <div className="my-12"> 
            {
               cart.map((item)=>(
                <CartItem key={item.id} item={item}/>
               ))
            }
           </div>

            <div> 
              <h4>Prodcut Summary</h4>
               <h4><b>Total Item : <b>{cart.length}</b></b></h4>
               <h4><b>Total Price : <b>0</b></b></h4>
               <button>CheckOut</button>
            </div>
        </div>
      ) : (<div> </div>)
    }
  </div>;
};

export default Cart;
