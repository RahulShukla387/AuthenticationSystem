 import axios from "axios";
 import { toast } from "react-toastify";
import { Rocket, User , Mail, Lock } from "lucide-react";
import { useEffect, useState } from "react";
import { useContextValues } from "../Context/Context";
import { useNavigate } from "react-router-dom";
function  Login() {
    const [state, setState] = useState('SignUp');
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    })
    const {loggedIn, setLoggedIn, backendUrl, data} = useContextValues();
   const navigate = useNavigate();
    let changeData = async(e)=>{
       const {name, value} = e.target;
       setForm((prev)=>(
        {
            ...prev,
            [name]: value,
        }
       ))
    }
       
   let submitData = async(e) =>{
     e.preventDefault();
     console.log(form);
     axios.defaults.withCredentials = true;
     if(state == 'SignUp') getRegisterData();
     else getLoggedInData();
  }
     const getRegisterData = async()=>{
        try{
            const value = await axios.post(backendUrl + "/api/auth/register", form );
            console.log(value);
            if(value.data.success == false){
                toast.error("User already Exist");
                return;
            }
            else{
                setLoggedIn(true);
                console.log( "isLoggedin status is", loggedIn );
                setState("Login");
                navigate("/");
                toast.success("Registered in successfully");
            }
        }
        catch(err){
            console.log("Loggin failed", err.message);
        }
     }
     const getLoggedInData = async()=>{
         try{
            const value = await axios.post(backendUrl + "/api/auth/login", form );
            console.log(value);
            if(value.data.success == false){
                toast.error("Wrong email or Password");
                return;
            }
            else{
                setLoggedIn(true);
                console.log( "isLoggedin status is", loggedIn );
                setState("Login");
                navigate("/");
                toast.success("Logged in successfully");
            }
        }
        catch(err){
            console.log("Loggin failed", err.message);
        }
       
     }
      useEffect(()=>{
            console.log( "isLoggedin status is", loggedIn );
            console.log( "user data is ", data);
      },[loggedIn])
    return ( <>
    <div className="bg-gradient-to-br from-blue-200 to-purple-400 " >
    <div className="flex ">  <Rocket/>  <h1 className="p-0.5"> MyAuth  </h1>   </div>
        <div className=" flex items-center justify-center min-h-screen px-6 sm:px-0 " >
            <div className=" flex flex-col items-center bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm">
                <h1 className="text-3xl" > 
                     {
            state === 'SignUp'?"Create Account": "Login"
        }
          </h1>
                <p className="" >  {
            state === 'SignUp'?"Create your Account": "Please Loging here"
         } </p>


        {
          state === 'SignUp' ? (
             <form action="" onSubmit={submitData} >
         <div className=" flex bg-transparent outline my-2 rounded space-x-1 " >
              <User/>
             <input className="bg-transparent cursor-pointer " type="text" name="name" value={form.name} id="name" placeholder= "Name" required onChange={changeData} />
         </div>
         <div className=" flex bg-transparent outline my-2 rounded space-x-1 " >
              <Mail/>
             <input className="bg-transparent cursor-pointer " type="email" name="email" value={form.email} id="email" placeholder="Email" required onChange={changeData} />
         </div>
         <div className=" flex bg-transparent outline  my-2 rounded space-x-1  " >
              <Lock/>
       <input className="bg-transparent cursor-pointer  " type="password" name="password" value={form.password} id="password" placeholder="Password" required onChange={changeData} />  
            </div>
             <p className="text-indigo-500 cursor-pointer" > Forget Password ? </p>
             <div className=" w-50 border rounded-2xl hover:bg-blue-400 text-center bg-gradient-to-tl from-blue-300 to-brown-40" >
              <button className=" text-slate-100  " >SignUp</button>
             </div>
             </form>
          ): ( 
                <form action="" onSubmit={submitData} >
         <div className=" flex bg-transparent outline my-2 rounded space-x-1 " >
              <Mail/>
             <input className="bg-transparent cursor-pointer " type="email" name="email" value={form.email} id="email" placeholder="Email" required onChange={changeData} />
         </div>
         <div className=" flex bg-transparent outline  my-2 rounded space-x-1  " >
              <Lock/>
       <input className="bg-transparent cursor-pointer  " type="password" name="password" value={form.password} id="password" placeholder="Password" required  onChange={changeData} />  
            </div>
             <p className="text-indigo-500 cursor-pointer" > Forget Password ? </p>
             <div className=" w-50 border rounded-2xl hover:bg-blue-400 text-center bg-gradient-to-tl from-blue-300 to-brown-40" >
              <button className=" text-slate-100  " >Login</button>
             </div>
             </form>
          ) 
        }
        
              {
            state === 'SignUp' ?(
             <div className="flex space-x-5 p-5 rounded ">  
             <p className=" cursor-pointer outline p-1" > Already have Account ? 
             <span onClick={ ()=> setState("Login")  } className="text-blue-500 cursor-pointer underline p-1">  Login Here </span> </p>
             </div>

                ): (
                    <div className="flex space-x-5 p-5 rounded ">  
             <p className=" cursor-pointer outline p-1" > Don't have Account ? 
             <span onClick={ ()=> setState("SignUp")  } className="text-blue-500 cursor-pointer underline p-1">  SignUp </span> </p>
             </div>
                )
              }
            </div>
        </div>
    </div>
        </>  );
}

export default  Login;