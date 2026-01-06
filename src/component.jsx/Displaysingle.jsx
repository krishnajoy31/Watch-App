import React, { useContext } from 'react'

import { useParams } from 'react-router-dom';
import { myContext } from '../context';

function Displaysingle() { 
     const {product}=useContext(myContext)
    const{cat}=useParams()//extract url parameters from the route.from prdt/:cat

    const productwatch=product.filter(pr=>pr.category===cat)
    console.log("productwatch",productwatch,cat);
    
    // searching by category from prdtimg.js file

  return (
    
  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", padding: "20px" , background: "pink"}}  >
      
      {
        productwatch.map(prd=>
           ( <div  style={{ borderRadius: "10px", padding: "15px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)", backgroundColor: "#fff", textAlign: "center", transition: "transform 0.3s" }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow = "0 14px 30px rgba(0,0,0,0.12)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)";
            }}
          >
               
                <img src={prd.Image} alt={prd} style={{ width: "100%", height: "250px", borderRadius: "8px", marginBottom: "10px" }} />
                 <p>{prd.productname}</p>
                <h3>price $ :{prd.price}</h3>
            </div>
           ))

      }
    </div>
  )
}

export default Displaysingle
