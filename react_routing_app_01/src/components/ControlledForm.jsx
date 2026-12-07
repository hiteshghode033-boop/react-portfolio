import { useState } from "react";

const ControlledForm = () => {

    const[username,setUsername]=useState("admin");
    const[password,setPassword]=useState("admin");
    const[cpass,setCPass]= useState();

    const changeUsername = (event) => {
        setUsername(event.target.value)
    }
    const changePassword = (e) => {
        setPassword(e.target.value)
    }
    const confirmPassword = (e) => {
       setCPass(e.target.value)
        
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        
         if(password==cpass)
        {
                alert("Username = "+username + "Password = "+password)
        document.write("Welcome User : "+username);
        }
        else{
            alert("password not matches with confirm password")
            alert("Password = "+password + "&& Confirm Password = "+cpass)
       
        }

    }


    return(
        <>
            <form onSubmit={handleSubmit}>

                Username : <input type="text" 
                                  value={username}
                                  onChange={changeUsername}/>
                Password : <input type="password"
                                  value={password}
                                  onChange={changePassword}/>
                Confirm Password : <input type="password" 
                                  value={cpass}
                                  onChange={confirmPassword}/>
                <button type="submit">Submit</button>
            </form>

        
        </>
    )
}
export default ControlledForm;