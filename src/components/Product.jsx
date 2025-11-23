import { useDispatch, useSelector } from "react-redux";
import { add } from "../redux/Slices/CounterSlice";
import { remove } from "../redux/Slices/CounterSlice";
import toast from "react-hot-toast";

const Product = ({post}) => {

  const {cart}=useSelector((state)=>state);
  const dispath=useDispatch();

  function addprodcut(){ 
   
    dispath(add(post));
    toast.success("product add");

  }

  function removeitem(){
    dispath(remove(post.id));
    toast.error("product remove");
  }
  
  return <div className="productInformation  flex flex-col justify-center items-center my-3">

    <div><b>{post.category}</b></div>
  
    <div><b>Product </b><b>{post.title}</b></div>

    <div>
      <img src={post.image} className="h-[200px] w-[200px]"></img>
    </div>

    <div><b>Price</b> <b>{post.price}</b></div>

    <div><b>{post.description.slice(0,50)}</b></div>

    <div>
      {
        cart.some((p)=>p.id==post.id)? <button className="cart"onClick={removeitem}>remove</button> :<button className="cart"onClick={addprodcut}>Add</button>
      }
    </div>

  </div>;
};

export default Product;
