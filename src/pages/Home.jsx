import React, { useEffect, useState } from 'react'
import { use } from 'react'
import Spinner from '../components/Spinner';

import Product from '../components/Product';

const Home = () => {
  const [loading,setloading]=useState(false);
  const [posts,setposts]=useState([]);
  
  async function getproduct(){
    
    setloading(true);
    
     try{

       const responce=await fetch("https://fakestoreapi.com/products");
       const data=await responce.json();
       setposts(data);
       console.log(data)

     }

     catch(error){
        
       alert("data is not recived from api");
       setposts([])
      
     }

     setloading(false);
  }

  useEffect(()=>{
    getproduct();
  },[]);
  
  return (
    <div>
      {
        loading ? (<Spinner/>): (
          posts.length > 0 ? (<div className='grid lg:grid-cols-3 sm:grid-cols-1 md:grid-cols-2 gap-10 my-14'> 
            {
              posts.map((post)=>(
                <Product key={post.id} post={post}/>
              ))
            }
          </div>): (<div> 
             <h4>NO PRODUCT IS FOUND</h4>
             <button>SHOP NOW</button>
          </div>)
        )
      }
    </div>
  )
}

export default Home
