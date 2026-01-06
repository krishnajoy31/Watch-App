import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Display from './component.jsx/Display';
import { myContext } from './context';
import { useState } from 'react';
import List from './component.jsx/List';
import Cart from './component.jsx/Cart';
import Carousal from './component.jsx/Carousal';
import Home from './component.jsx/Home';
import { productwatch } from './component.jsx/Prdimg';
import Displaysingle from './component.jsx/Displaysingle';
import Reg from './component.jsx/Reg';
import Login from './component.jsx/Login';
import Productdetails from './component.jsx/Productdetails';
import Buybutton from './component.jsx/Buybutton';
import Addadmin from './component.jsx/Addadmin';
import Admin from './component.jsx/Admin';
import Delete from './component.jsx/Delete';



function App() { 
  const[product, setProduct]=useState(productwatch)
  const[ like, setLike ]=useState([])
  const[cart,setCart]=useState([])
  const[user,setUser]=useState([])
  return (
    <div>
      <myContext.Provider value={{like, setLike, cart, setCart, product,user, setUser}}>
    <BrowserRouter>
       <Routes>
         <Route path='watch' element={<Display/>}></Route>
           <Route path='list' element={<List/>}></Route>
            <Route path='cart' element={<Cart/>}></Route>
             <Route path='carousal' element={<Carousal/>}></Route>
              <Route path='home' element={<Home/>}></Route>
               <Route path='prdimg/:cat' element={<Displaysingle/>}></Route>
               <Route path='reg' element={<Reg/>}></Route>
                 <Route path='login' element={<Login/>}></Route>
                 <Route path='oneproduct/:id' element={<Productdetails/>}></Route>//
                   <Route path='buybutton' element={<Buybutton/>}></Route>
                     <Route path='addadmin' element={<Addadmin/>}></Route>
                      <Route path='admin' element={<Admin/>}></Route>
                       <Route path='delete' element={< Delete/>}></Route>
                   





       </Routes>
       </BrowserRouter> 
      </myContext.Provider>
    </div>
  );
}

export default App;

