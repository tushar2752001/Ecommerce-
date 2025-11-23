import React from 'react'
import logo from '../components/logo/logo.png'
import { NavLink } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='flex  justify-center items-center justify-between bg-blue-950 text-white font-bold
    fixed top-0 right-0 left-0  '>

       <ul>
        <li>
          <img src={logo} className='h-[50px]'></img>
        </li>
       </ul>
      
    

        <ul className=' flex gap-3'>
          <li>
            <NavLink to="/Home">Home</NavLink>
          </li>
          
          <li>
            <NavLink to="/Mens">Mens</NavLink>
          </li>

           <li>
            <NavLink to="/Women">Women</NavLink>
          </li>

          <li>
            <NavLink to="/Sport">Sports</NavLink>
          </li>
          

          <li>
            <NavLink to="/Cart">Cart</NavLink>
          </li>
      </ul>
    </div>
  )
}

export default Navbar
