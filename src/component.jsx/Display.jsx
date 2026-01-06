import React, { useContext, useState } from 'react'
import { productwatch } from './Prdimg'
import { myContext } from '../context';
import { Link, useNavigate } from 'react-router-dom';


function Display() {
  const { like, cart, setCart, setLike ,product} = useContext(myContext);

 const [searchquery, setSearchquery] = useState("");
const [filteredData, setFilteredData] = useState(product);

const nav = useNavigate();

  function handleLike(prod) {
    if (like.includes(prod)) {
      setLike(like.filter(item => item !== prod))
    }
    else {
      setLike([...like, prod])
    }
  }
  console.log("liked", like);
  function handleAddtocart(prod) {
    if (cart.includes(prod)) {
      setCart(cart.filter(item => item !== prod))
    }
    else {
      setCart([...cart, prod])
    }
  }

  
  function handleSearch(e) {
         const query = e.target.value
        setSearchquery(query)
        const filtered = product.filter(productS => (productS.productname?.toLowerCase().includes(query.toLowerCase()) || false)||
            (productS.price?.toString().includes(query) || false)||
            (productS.category?.toLowerCase().includes(query.toLowerCase()) || false))
        setFilteredData(filtered)
    }

    console.log("filter",filteredData);

    const categories=[...new Set(product.map(product=>product.category))];
    console.log("category:",categories);
    function handleselect(e){
        const query=e.target.value
        nav(`/Prdimg/${query}`)
    }


  return (
    <header>
    <div>
       <div style={{ textAlign: "center", marginBottom: "30px" }}>
      <h1 style={{ textAlign: "center", background: "linear-gradient(90deg, #ea66b1ff, #4c4ba2ff)", color: "white", padding: "15px", borderRadius: "8px", marginBottom: "10px" }}>TIME TO START..</h1>

      <h2 style={{ textAlign: "center", color: "#333", marginBottom: "20px" }}>PRODUCT DETAILS</h2>

<hr></hr>

  <input style={{ padding: "4px 5px", border: "1px solid gray", marginLeft: "75px" }} type='text' placeholder='search' value={searchquery} onChange={handleSearch}></input> &nbsp;
           
            <select style={{ padding: "4px 5px", boxShadow: "2px 3px" }} onChange={handleselect}>
                <option>select category</option>
                {
                    categories.map(cate =>
                        <option>{cate}</option>
                    )
                }
            </select>
            &nbsp;&nbsp;&nbsp;&nbsp;

        <Link to="/List"><button style={{ padding: "8px 16px", backgroundColor: "#ff4d6d", color: "white", borderRadius: "6px", border: "none", marginRight: "10px", cursor: "pointer", fontWeight: "bold" }} >Like 👍</button></Link>
        <Link to="/Cart"><button style={{ padding: "8px 16px", backgroundColor: "#ff9f1c", color: "white", borderRadius: "6px", border: "none", cursor: "pointer", fontWeight: "bold" }}>Add to cart 🛒</button> </Link>
     <hr></hr>
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", padding: "20px", background: "pink" }}  >
      
        {
        filteredData.map((pdt,id) => (
          <Link to={`/oneproduct/${pdt.id}`}>
          <div key={pdt.id} style={{ borderRadius: "10px", padding: "15px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)", backgroundColor: "#fff", textAlign: "center", transition: "transform 0.3s" }}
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
              style={{ width: "100%", height: "250px", borderRadius: "8px", marginBottom: "10px" }} />

            <h3 style={{ color: "#333" }}>{pdt.productname}</h3>
            <p style={{ color: "#777" }}>Brand: {pdt.brand}</p>

            <div style={{ marginTop: "10px" }}>
              <button onClick={(e) =>{e.preventDefault(); handleLike(pdt);}}
                style={{ width: "110px", height: "35px", backgroundColor: like.includes(pdt) ? "#6c757d" : "red", color: "white", borderRadius: "6px", border: "none", cursor: "pointer", marginRight: "10px" }}>
                {like.includes(pdt) ? "Unlike 👎" : "Like 👍"}
              </button>

              <button
                onClick={(e) => {e.preventDefault(); handleAddtocart(pdt);}} style={{
                  width: "140px", height: "35px", backgroundColor: cart.includes(pdt) ? "#adb5bd" : "green", color: "white",
                  borderRadius: "6px", border: "none", cursor: "pointer"
                }}> {cart.includes(pdt) ? "Added ✔" : "Add to cart 🛒"}
              </button>
            </div>
            
          </div>
          </Link>
          
        ))}
       </div>
 <footer>
          <div style={{ height: "2px", backgroundColor: "#ddd", margin: "20px 0" }}>
        <hr></hr>
        <p style={{ textAlign: "center", color: "#555", marginTop: "20px" }}>© 2025 WatchProject. All rights reserved.</p>
<div style={{ marginTop: "20px", color: "#555", marginLeft:"100px"  }}>
<ul style={{ listStyleType: "none" }}>
<li><b>ABOUT COMPANY</b></li>
<li>About Us</li>
  <li>Store Locator</li>
 <li>Blogs</li>
<li>Franchise</li>
<li>Careers</li>
<li>Annual Results</li>
<li>Press Releases</li>
<li>Compliance </li>
</ul>
  </div>
  <div style={{   marginTop: "-220px", color: "#555", marginLeft:"300px"  }}>
<ul style={{ listStyleType: "none" }}>
  <li><b>ONLINE SHOPPING</b></li>
<li>New Arrivals</li>
<li>Men's Watches</li>
<li>Women's Watches</li>
<li>Smart Watches</li>
<li>Watch Offers</li>
<li>Watch Servicing</li>
</ul>
  </div>
  <div>
    <ul style={{ listStyleType: "none", marginLeft:"500px", marginTop: "-200px", color: "#555"  }}>
      <li><b>SOCIAL MEDIA</b></li>
      <ul>
        <img src="https://media-assets.swiggy.com/portal/testing/seo-home/Linkedin.svg" alt=""></img>
        <img src="https://media-assets.swiggy.com/portal/testing/seo-home/icon-instagram.svg" alt=""></img>
        <img src="https://media-assets.swiggy.com/portal/testing/seo-home/icon-facebook.svg" alt=""></img>
        <img src="https://media-assets.swiggy.com/portal/testing/seo-home/Twitter.svg" alt=""></img>
      </ul>

    </ul>
    
  </div>




</div>
        </footer>
    </div>
    </header>
  )
}

export default Display





