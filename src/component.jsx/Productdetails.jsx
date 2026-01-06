import React from 'react'
import { productwatch } from './Prdimg';
import { Link, useParams } from 'react-router-dom';

function Productdetails() {
    const { id } = useParams();
    const pdt=productwatch.find(p=>p.id.toString() === id);
    // finding product by id from prdtimg.js file, then matching with url parameter id
  return (
    <div>
      
    <h2>Product Details</h2>
    <div>
      <div  style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", padding: "20px", background: "pink" }}  >
       
         <div key={pdt.id} style={{ borderRadius: "10px", padding: "15px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)", backgroundColor: "#fff", textAlign: "center", transition: "transform 0.3s" ,height:"450px",width:"400px", margin:"auto"}}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow = "0 14px 30px rgba(0,0,0,0.12)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)";
            }}
          >
             <img src={pdt.Image} alt={pdt.productname}
               style={{ width: "50%", height: "250px", borderRadius: "8px",  }} />

            <h5 style={{ color: "#333" }}>{pdt.productname}</h5>
            <p style={{ color: "#777" }}>Brand: {pdt.brand}</p>
             <p style={{ color: "#2e7d32", fontSize: "14px", marginBottom: "6px" }}>{pdt.category} </p>

            <h3 style={{ color: "#1565c0", margin: "8px 0" }}>  Price ${pdt.price} </h3>


        <Link to="/buybutton"><button style={{ padding: "8px 16px", backgroundColor: "blue", color: "white", borderRadius: "6px", border: "none", marginRight: "10px", cursor: "pointer", fontWeight: "bold" }} >Buy Now</button></Link>   
          </div>
          
           </div>
    </div>
   
    
          
          
           
        
        
          
          

      
      
    </div>
  )
}

export default Productdetails
