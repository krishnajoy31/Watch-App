import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { myContext } from '../context'

function Reg() {
  const nav = useNavigate()
    const { user, setUser } = useContext(myContext)

    const [fname, setfname] = useState("")
    const [lname, setlname] = useState("")
    const [pass, setpass] = useState("")
    const [email, setemail] = useState("")



    
    function handleReg() {
        if (!fname || !lname || !pass || !email) {
            alert("all fields are required")
        
        }else {
        alert("Registration successful")
        // path
        nav("/login")
    }
}
   
    return (
 
    //  <div style={{ backgroundImage:"URL(https://m.media-amazon.com/images/I/71pbZyAmuKL._SX679_.jpg )",width:"100%",height:"100%",}}>
      <div style={{ background: "linear-gradient(90deg, #ea66b1ff, #4c4ba2ff)",width:"70%",height:"70%",alignContent:"center", flex:"wrap",borderRadius:"10px",textAlign:"center",color:"ButtonShadow" ,marginLeft:"170px",}}>
            
                    <h2 style={{ marginLeft: "24px",marginTop:"60px" ,fontSize:"40px"}}>Welcome</h2>
                    <br></br><p>first time using..? please register here.</p><br></br>

                  <label>First name:-</label>  <input style={{borderRadius:"10px"}} type='text'placeholder='firstname'value={fname}onChange={(e)=>setfname(e.target.value)}></input><br></br><br></br>
                  <label>Lastname :-</label><input style={{borderRadius:"10px"}} type='text'placeholder='lastname'value={lname}onChange={(e)=>setlname(e.target.value)}></input><br></br><br></br>
                 <label>Email ID :-</label> <input style={{borderRadius:"10px"}} type='email'placeholder='email'value={email}onChange={(e)=>setemail(e.target.value)}></input><br></br><br></br>
                 <label>password :-</label> <input style={{borderRadius:"10px"}} type='text'placeholder='password'value={pass}onChange={(e)=>setpass(e.target.value)}></input><br></br><br></br>
                
<button style={{borderRadius:"10px"}} onClick={handleReg}>register</button>




</div>

// </div>
           
      
    
  )
}

export default Reg
