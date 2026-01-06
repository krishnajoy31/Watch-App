import React, {  useState } from 'react'

import { Link, useNavigate } from 'react-router-dom'

function Login() {
  
    const[name,setname]=useState("")
    const[pass,setpass]=useState("")
    const nav=useNavigate()

   function handleLogin(){
        if(name===''||pass===''){
            alert("all fields are required ! ")
           
        }else{
            alert("Login successfull..")
            nav('/watch')
        }
    }
  return (
     <div style={{ background: "linear-gradient(90deg, #ea66b1ff, #4c4ba2ff)",width:"70%",height:"70%",alignContent:"center", flex:"wrap",borderRadius:"10px",textAlign:"center",color:"ButtonShadow" ,marginLeft:"170px"}}>
            
                    <h2 style={{ marginLeft: "24px",marginTop:"60px" ,fontSize:"40px"}}>Welcome</h2>
                    <br></br><p> Login ...</p><br></br>

                  username :-<input style={{borderRadius:"10px"}} type='text'placeholder='enter username'value={name}onChange={(e)=>setname(e.target.value)}></input><br></br><br></br>
                  
                  password :- <input style={{borderRadius:"10px"}} type='text'placeholder=' enter password'value={pass}onChange={(e)=>setpass(e.target.value)}></input><br></br><br></br>
                
<button style={{borderRadius:"10px"}} onClick={handleLogin}>login</button><br></br>
<Link to={'/reg'}>sign up</Link>





</div>
  )
}

export default Login
