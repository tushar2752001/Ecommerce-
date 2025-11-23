import React, { useEffect, useState } from 'react'
import { use } from 'react'
import Spinner from '../components/Spinner';
import MensProduct from '../components/MensProduct';

const Mens = () => {

    const [loading,setloading]=useState(false);
    const [post,setposts]=useState([]);
  

   async  function getproduct(){

         setloading(true);

          try {

             const responce=await fetch("http://localhost:3000/product");
             const data=await responce.json();
             setposts(data);
             console.log(post);

          }

          catch(error){
            alert('data is not revied by api');
            setposts([]);

          }
          setloading(false);
    }

    useEffect(()=>{
        getproduct();
    },[])

  return (
    <div>
      {
         loading ? (<Spinner/>) :(
            post.length > 0 ? (<div> 
                {
                    post.map((mensProduct)=>{
                        <MensProduct key={mensProduct.id} mensProduct={mensProduct}/>
                    })
                }
            </div>) : (<div>
                <h4>No Product Is Found</h4>
                <button>Shop Now</button>
            </div>)
         )
      }
    </div>
  )
}

export default Mens
