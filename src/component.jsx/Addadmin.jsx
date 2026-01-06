import React, { useState } from 'react'
import { productwatch } from './Prdimg'
import { useNavigate } from 'react-router-dom'

function Addadmin() {
    const[product,setproduct]=useState(productwatch||[])
    const[productname,setproductname]=useState('')
    const[Image,setImage]=useState("")
    const[price,setprice]=useState("")
    const[category,setcategory]=useState("")
    const[description,setdescription]=useState("")
    const nav=useNavigate();
   function Add(){
    if(!Image || !productname || !price || !category || !description){
        alert("please fill all the details")
        return
    }
    const existingitem=product.find((item)=>item.productname.toLowerCase()===productname.toLowerCase());

    if(existingitem){
        alert("product already exists")
        return
    }
    const newitem={
        productname,
        Image,
        price,
        category,
        description
    }
setproduct([...product,newitem]);

setproductname("");
setImage("");
setprice("");
setcategory("");
setdescription("");

alert("product added successfully")
   }
   function Del(){
    nav('/delete')
   }

  return (
  <div>
      <div style={{height:"6000px",backgroundColor:"ButtonFace",fontFamily:"cursive"}}>

      
        <h2>Add Product</h2>
        <table>
            <br></br>
      <tr><td>  <input type="text" placeholder="Product Name" value={productname} onChange={(e) => setproductname(e.target.value)} /></td></tr>
        <tr><td><input type="text" placeholder="Image" value={Image} onChange={(e) => setImage(e.target.value)} /></td></tr>
  <tr><td>     <input type="number" placeholder="Price" value={price} onChange={(e) => setprice(e.target.value)} /></td></tr>
      <tr><td>  <input type="text" placeholder="Category" value={category} onChange={(e) => setcategory(e.target.value)} /></td></tr>
     <tr><td>   <textarea placeholder="Description" value={description} onChange={(e) => setdescription(e.target.value)}></textarea></td></tr>
        <button onClick={Add}>Add Product</button>
        <br></br><br></br>
         <button onClick={Del}>Delete</button>
         <br></br><br></br>
        </table>
   
       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", padding: "20px" , background: "orange"}}  >
        {
          product.map((productwatch,index) =>(
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", padding: "20px" , background: "pink"}}  >
             <div key={productwatch.id} style={{ borderRadius: "10px", padding: "15px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)", backgroundColor: "#fff", textAlign: "center", transition: "transform 0.3s" }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow = "0 14px 30px rgba(0,0,0,0.12)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)";
            }}
          >
            <img src={productwatch.Image} alt={productwatch.productname}
              style={{ width: "100%", height: "250px", borderRadius: "8px", marginBottom: "10px" }} />

            <h4 style={{ color: "#333" }}>{productwatch.productname}</h4>
            <p style={{ color: "#777" }}>Brand: {productwatch.brand}</p>
              <h3>price $ :{productwatch.price}</h3>

         
          </div></div>
          ))
        }
      </div>
       </div>
  </div>
  )
}

export default Addadmin
