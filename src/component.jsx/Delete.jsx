import React, { useContext, useState } from 'react'
import { myContext } from '../context';

function Delete() {
  const{product,setproduct}=useContext(myContext)
  const[pdtname,setpdtname]=useState('')
  const[category,setpdtcategory]=useState('')

  function Deletepro(){
    if(!pdtname||!category){
      alert("please enter both product name & category");
      return;
    }
    const deletingitem=product.find(
      (listitem)=>listitem.pdtname.toLowerCase()===pdtname.toLowerCase()&&listitem.category.toLowerCase()===category.toLowerCase()
    );
    if(!deletingitem){
      alert("no product found with this name & category");
      return;
    }
    if(!window.confirm("are you sure you want to delete this product ?")){

    }
    //delete the item using filter
    const updatedList=product.filter(
      (listitem) =>
        !(listitem.pdtname.toLowerCase()===pdtname.toLowerCase()&& listitem.category.toLowerCase()===category.toLowerCase())
    );
    //update state
    setproduct(updatedList);
    alert("product deleted successfully !..");
    //clear fields
    setpdtname("");
    setpdtcategory("");

  }
  
  return (
    <div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", padding: "20px" , background: "pink"}}  >
      <div>
        <h3 style={{fontSize:"50px",paddingTop:"80px",color:"white"}}><strong>are you sure you want to delete product from this collections ?</strong></h3>
     <br></br><br></br>
     <table>
      <tr>
        <td>
           <strong>product name:</strong>  </td> </tr>
           <input value={pdtname}onChange={(e)=>setpdtname(e.target.value)}></input>

           <tr>
        <td>
           <strong>category : </strong>  </td> </tr>
           <input value={category}onChange={(e)=>setpdtcategory(e.target.value)}></input>
     
     </table>
     <br></br>
     <button style={{backgroundColor:"white",color:"black",marginLeft:"80px"}} onClick={Deletepro}>Delete</button>
      </div>
      <br></br><br></br><br></br>
      </div>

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
  )
}

export default Delete
