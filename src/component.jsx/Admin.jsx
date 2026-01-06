import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Admin() {
    const[name,setname]=useState('')
    const[email,setemail]=useState('')
    const[pass,setpass]=useState('')
    const nav=useNavigate()
    function handleadminlogin(){
        if(name==="krishna"&pass==="123"&email==="qwe@123"){
            alert("admin login successfull !")
            nav('/addadmin')
        }
        else{
            alert("login failed")
        }
    }
  return (
    <div style={{ background: "linear-gradient(90deg, #ea66b1ff, #4c4ba2ff)",width:"70%",height:"70%",alignContent:"center", flex:"wrap",borderRadius:"10px",textAlign:"center",color:"ButtonShadow" ,marginLeft:"170px"}}>
            
                    <h2 style={{ marginLeft: "24px",marginTop:"60px" ,fontSize:"40px"}}>Welcome</h2>
                    <br></br><p> admin</p><br></br>
                    <p> admin can only use</p>

                  username :-<input style={{borderRadius:"10px"}} type='text'placeholder='enter username'value={name}onChange={(e)=>setname(e.target.value)}></input><br></br><br></br>
                  
                    Email :-<input style={{borderRadius:"10px"}} type='text'placeholder='enter email'value={email}onChange={(e)=>setemail(e.target.value)}></input><br></br><br></br>
                  password :- <input style={{borderRadius:"10px"}} type='text'placeholder=' enter password'value={pass}onChange={(e)=>setpass(e.target.value)}></input><br></br><br></br>
                
<button style={{borderRadius:"10px"}} onClick={handleadminlogin}> Admin login</button><br></br>






</div>
  )
}

export default Admin
