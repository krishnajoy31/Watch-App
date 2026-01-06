import React, { useContext, useState, useEffect } from 'react'
import { myContext } from '../context';
import { Link, useNavigate } from 'react-router-dom';
import { Carousel } from 'react-bootstrap';

function Home() {

    const { product } = useContext(myContext)
    const [searchquery, setSearchquery] = useState("");
const [filteredData, setFilteredData] = useState(product);
const nav= useNavigate();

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

    const watchitem=[
    {
        image:'https://justintime.in/cdn/shop/files/For_Her2.jpg?v=1763364433' ,
        title:'womens watch' ,
        description:'style that works all evening . '
    },

    {
        image: 'https://justintime.in/cdn/shop/files/For_Him2.jpg?v=1763364465',
        title: 'mens watch',
        description:'Mens Bestseller Watches.'
    },
    {
        image:'https://justintime.in/cdn/shop/files/Rose-gold-watches_web_1900x.jpg?v=7241069732109610973' ,
        title:'Rose Gold Watches' ,
        description:' Wedding Gift For Couple .'
    },
    
]


  return (
    <header>
    <div>
        <h1 style={{ textAlign: "center", background: "linear-gradient(90deg, #ea66b1ff, #4c4ba2ff)", color: "white", padding: "15px", borderRadius: "8px", marginBottom: "10px" }}>TIME TO START..</h1>
 
     <hr></hr>
       <input style={{ padding: "4px 5px", border: "1px solid gray", marginLeft: "75px" }} type='text' placeholder='search' value={searchquery} onChange={handleSearch}></input> &nbsp;
            <select style={{ padding: "4px 5px", boxShadow: "2px 3px" }} onChange={handleselect}>
                <option>select category</option>
                {
                    categories.map(cate =>
                        <option key={cate} value={cate}>{cate}</option>
                    )
                }
            </select>
            <Link to="/admin"><button style={{marginRight:"10px", padding: "8px 16px", backgroundColor: "#de4dffff", color: "white", borderRadius: "6px", border: "none", marginLeft: "600px", cursor: "pointer", fontWeight: "bold" }} >Admin</button></Link>
<Link to="/login"><button style={{ padding: "8px 16px", backgroundColor: "#de4dffff", color: "white", borderRadius: "6px", border: "none", marginRight: "250px", cursor: "pointer", fontWeight: "bold" }} >Login</button></Link>
<hr></hr>
 <div className='container-fluid'>
     

    <Carousel>
         {watchitem.map((item,index)=>(
                    <Carousel.Item key={index}>
                        <img className='d-block' src={item.image} alt={item.title}style={{height:'500px',objectFit:'cover' ,width:'1500px'}}></img>
                    <Carousel.Caption className='text-white' style={{marginTop:'100px'}}>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                    </Carousel.Caption>
                    </Carousel.Item>
                ))}

    </Carousel>
    </div>
 <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", padding: "20px" , background: "pink"}}  >
              {
                filteredData.map((pdt) =>(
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

            <h4 style={{ color: "#333" }}>{pdt.productname}</h4>
            <p style={{ color: "#777" }}>Brand: {pdt.brand}</p>
              <h3>price $ :{pdt.price}</h3>

         
          </div>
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

export default Home
