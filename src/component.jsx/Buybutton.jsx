import React, { useContext, useState } from 'react'
import { myContext } from '../context'
import { Link, useNavigate } from 'react-router-dom'

function Buybutton() {
    
      const { setUser } = useContext(myContext)
    
        const [fname, setfname] = useState("")
        const [lname, setlname] = useState("")
        const [place, setplace] = useState("")
        const [email, setemail] = useState("")
        const [pay, setpay] = useState("")
 const nav=useNavigate()
   function handleregister() {
        if (!fname || !lname ||  !email||!place||!pay) {
            alert("all fields are required !")
          
       
        }else{
        alert("Your order has been placed successfully!  , Thank you for shopping with us.,  We hope to see you again soon.")
        nav('/home')
    }
    }


    return (
        <div className='full' style={{  borderRadius: "10px", background: "linear-gradient(90deg, #ea66b1ff, #4c4ba2ff)" , height: "400px", width: "500px", marginLeft: "30%", marginTop: "5%" ,boxShadow: "0 4px 10px rgba(0,0,0,0.1)",}}>
          
            <div className='inside'>
                <div className='heading'>
                    
                    <h2 style={{ marginLeft: "24px" }}>Details</h2></div>
                <table className='tab'>
                    <tr>
                        <td><label htmlFor=''>first name:</label></td>
                        <td><label htmlFor=''>last name:</label></td>
                    </tr>
                    <tr className='rw'>
                        <td><input style={{ border: "1px solid black", borderRadius: "5px" }} type='text' required value={fname} onChange={(e) => setfname(e.target.value)}/></td>
                        <td><input style={{ border: "1px solid black", borderRadius: "5px" }} type='text' required value={lname} onChange={(e) => setlname(e.target.value)}/></td>
                    </tr>
<tr>
    <td><label htmlFor=''>place:</label></td>
</tr>
<tr>
    <td><input style={{ border: "1px solid black", borderRadius: "5px" }} type='text' required value={place} onChange={(e) => setplace(e.target.value)}/></td>
</tr>
                    <tr>
                        <td><label htmlFor=''>email:</label></td>
                    </tr>
                    <tr className='rw'>
                        <td><input style={{ border: "1px solid black", borderRadius: "5px" }} className='data' type="email" value={email} onChange={(e) => setemail(e.target.value)}></input></td>
                    </tr>
                    <tr>
                        <td><label htmlFor=''>payment method:</label></td>
                    </tr>
                    <tr>
                        <td><select style={{ border: "1px solid black", borderRadius: "5px" }} required value={pay} onChange={(e) => setpay(e.target.value)}>
                            <option value="">Select Payment Method</option>
                            <option value="credit">Credit Card</option>
                            <option value="debit">Debit Card</option>
                            <option value="upi">UPI</option>
                        </select></td>
                    </tr>


                    <br></br>
                    <tr>
                        <td><button className='btn1' style={{ textAlign: "center", borderRadius: "3px", backgroundColor: "green" }} onClick={() => handleregister()}>submit</button></td>
                    </tr>
                </table>


            </div>
            
      
    </div>
   
  )
}


export default Buybutton
