import React from 'react'
import { Carousel } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css';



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

function Carousal() {
  return (
    
    <div className='container-fluid'>
        <h1 style={{ textAlign: "center", background: "linear-gradient(90deg, #ea66b1ff, #4c4ba2ff)", color: "white", padding: "15px", borderRadius: "8px", marginBottom: "10px" }}>TIME TO START..</h1>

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
  )
}

export default Carousal
