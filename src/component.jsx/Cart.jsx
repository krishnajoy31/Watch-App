import React, { useContext } from 'react'
import { myContext } from '../context';

function Cart() {
    const{cart}=useContext(myContext);
    console.log("cart item",cart);
  return (
    <div>
      <div style={{ padding: "40px", backgroundColor: "#f5f7fa" }}>
  <h2
    style={{ textAlign: "center", marginBottom: "30px", fontSize: "28px", fontWeight: "600", color: "#222"  }} >  🛒 Cart Products </h2>

  <div
    style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "30px",background:"pink"  }} >
    {cart.length > 0 ? (
      cart.map(item => (
        <div
          key={item.productname}
          style={{ width: "270px", backgroundColor: "#ffffff", borderRadius: "14px", overflow: "hidden", 
            boxShadow: "0 8px 20px rgba(0,0,0,0.1)",transition: "transform 0.3s ease, box-shadow 0.3s ease" }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = "translateY(-6px)";
            e.currentTarget.style.boxShadow = "0 16px 32px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.1)";
          }}
        >
          <img src={item.Image} alt={item.productname} style={{  width: "100%",  height: "200px", }}/>

          <div style={{ padding: "16px" }}>
            <h4 style={{ margin: "6px 0", color: "#333" }}> {item.productname} </h4>

            <p style={{ color: "#388e3c", fontSize: "14px", marginBottom: "6px" }}>  {item.category} </p>

            <h3 style={{ color: "#1976d2", margin: "8px 0" }}> ${item.price}</h3>

            <div
              style={{ display: "inline-block", padding: "5px 12px", backgroundColor: "#e3f2fd", color: "#0d47a1",
                 fontSize: "13px", borderRadius: "20px", fontWeight: "500" }}  >
              Qty: {item.quantity}
            </div>
          </div>
        </div>
      ))
    ) : (
      <p
        style={{ textAlign: "center", color: "#c62828", fontSize: "18px", marginTop: "40px" }} > Your cart is empty 🛍️ </p>
    )}
  </div>
</div>

    </div>
  )
}

export default Cart
