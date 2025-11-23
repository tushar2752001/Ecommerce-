import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Product from "./components/Product";
import Home from "./pages/Home";
import Mens from "./pages/Mens";
import Women from "./pages/Women";
import Sport from "./pages/Sport";
import Cart from "./pages/Cart";

const App = () => {
  return <>
   <div>
     <Navbar/>
   </div>

    <div>
      <Routes>
        <Route path="/Home" element={<Home/>}></Route>
        <Route path="/Mens" element={<Mens/>}></Route>
        <Route path="/Women" element={<Women/>}></Route>
        <Route path="/Sport" element={<Sport/>}></Route>
        <Route path="/Cart" element={<Cart/>}></Route>
      </Routes>
    </div>
  </>;
};

export default App;
