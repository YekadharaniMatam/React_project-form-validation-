import {useState} from "react";
function Form()
{
    const[username,setusername]=useState("");
    const[email,setemail]=useState("");
    const[password,setpassword]=useState("");

    const[usernameerror,setusernameerror]=useState("");
    const[emailerror,setemailerror]=useState("");
    const[passworderror,setpassworderror]=useState("");
    function handleusername(e)
    {
        setusername(e.target.value);
    }
    function handleemail(e)
    {
        setemail(e.target.value);
    }
    function handlepassword(e)
    {
        setpassword(e.target.value);
    }
    // function handlesubmit()
    // {
    //     console.log(username,email,password);
    // }
    const handlesubmit=(e)=>{
         let msg=true;
        e.preventDefault();
        if(username.length<5)
        {
            setusernameerror("username must be 5 characters");
            msg=false;
        }
        else{
            setusernameerror("");
        }
        if(email.length<5)
        {
            setemailerror("email must be 5 characters");
            msg=false;
        }
        else{
            setemailerror("");
        }
        if(password.length<5)
        {
            setpassworderror("password must be 5 characters");
            msg=false;
        }
        else{
            setpassworderror("");
        }
        if(msg)
        {
            alert("Thank You For Submitting!");
        }
        else{
          alert("Form is Not submited Please Check fields");
        }
    };
    return(
        <div style={{display:"flex",
        flexDirection:"column",
        alignItems:"center",
        justifyContent:"center",
        height:"100vh",
        padding:"20px",
        margin:"20px",
        border:"2px solid black",
        borderRadius:"10px",
        boxShadow:"0px 0px 10px",
        backgroundColor:"grey"}}>
            <h1 style={{
            textAlign: "center",
            color: "#333",
            marginBottom: "25px",
          }}>. . . PLEASE REGISTER . . . </h1>
          <label style={{color:"black",fontWeight:"bold"}}>USER NAME:</label>
            <input  style={{ width:"250px",height:"50px",borderRadius:"10px",marginTop:"5px",border:"1px solid black"}}type="text" placeholder="Enter Your username" value={username} onChange={handleusername}/><br />
            <label style={{color:"black",fontWeight:"bold"}}>EMAIL:</label>
            <input  style={{ width:"250px",height:"50px",borderRadius:"10px",marginTop:"5px",border:"1px solid black"}}type="email" placeholder="Enter Your email" value={email} onChange={handleemail}/><br />
            <label style={{color:"black",fontWeight:"bold"}}>PASSOWRD:</label>
            <input  style={{ width:"250px",height:"50px",borderRadius:"10px",marginTop:"5px",border:"1px solid black"}}type="password" placeholder="Enter Your password" value={password} onChange={handlepassword}/><br />
            <button style={{ height: "45px",backgroundColor: "#6e7d4c92",
            color: "white",
            border: "1px solid black",
            fontWeight:"bold",
            borderRadius: "8px",
            fontSize: "17px",
            cursor: "pointer",
            transision:"backgroundColor 0s ease",
            marginTop: "10px"}}onClick={handlesubmit}>SUBMIT</button>
        </div>
    )
}
export default Form;

