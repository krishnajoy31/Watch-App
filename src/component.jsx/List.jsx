import React, { useContext } from 'react'
import { myContext } from '../context';

function List() {
    const{like}=useContext(myContext);
    console.log("liked items", like);
  return (
    <div>
    <div style={{ padding: "40px", backgroundColor: "#fafafa" }}>
  <h2 style={{textAlign: "center",marginBottom: "30px",fontSize: "28px",fontWeight: "600",color: "#333"}} >❤️ Liked Products</h2>

  <div
    style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "30px",background:"pink" }} >
    {like.length > 0 ? (
      like.map(item => (
        <div key={item.productname}
          style={{ width: "260px", borderRadius: "14px", overflow: "hidden", backgroundColor: "#ffffffff",
             boxShadow: "0 8px 20px rgba(0,0,0,0.08)", transition: "transform 0.3s ease, box-shadow 0.3s ease" }}
        
            onMouseEnter={e => {
            e.currentTarget.style.transform = "translateY(-6px)";
            e.currentTarget.style.boxShadow = "0 14px 30px rgba(0,0,0,0.12)"; }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)"; }}          
            >

          <img src={item.Image} alt={item.productname}
            style={{ width: "100%", height: "200px",  }}/>

          <div style={{ padding: "15px" }}>
            <h4 style={{ margin: "8px 0", color: "#222" }}>{item.productname}</h4>

            <p style={{ color: "#2e7d32", fontSize: "14px", marginBottom: "6px" }}>{item.category} </p>

            <h3 style={{ color: "#1565c0", margin: "8px 0" }}>  ${item.price} </h3>

            <span
              style={{ display: "inline-block",  marginTop: "6px",  padding: "4px 10px",  backgroundColor: "#fff3e0",
                  color: "#e65100",  fontSize: "13px", borderRadius: "20px", fontWeight: "500" }} > Qty: {item.quantity} </span>
         
          </div>
        </div>
      ))
    ) : (
      <p style={{ textAlign: "center", color: "#c62828", fontSize: "18px", marginTop: "40px" }}> No liked items to display 💔</p>
    
    )}
  </div>
</div>

    </div>
  )
}

export default List
