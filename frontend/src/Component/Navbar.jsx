import { Rocket, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useContextValues } from "../Context/Context";
import { toast } from "react-toastify";
import axios from "axios";
function Navbar() {
  const { loggedIn, backendUrl, setLoggedIn , setData } = useContextValues();
    const navigate = useNavigate();
     let logOutData = async ()=>{
      try{

        let res = await axios.post(backendUrl + "/api/auth/logout",{},{withCredentials: true} )
        if(res.data.success == true){
          console.log(" Your logged out res is  ", res );
          setLoggedIn(false);
          setData(null);
          toast.success("You logged out successfully");
        }
        else{
          toast.error("Some error occured try again");
        }
      }
      catch(err){
         toast.error(err.message);
      }
     }
    return ( <>
      <div className="  flex justify-between w-full items-center p-4 sm:  sm:px-24 absolute top-0   " >
        <div className="flex ">  <Rocket/>  <h1 className="p-0.5"> MyAuth  </h1>   </div>
        {
          (loggedIn == false)?(

            <button onClick={()=>{navigate("/login")}} className="flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100 transition-all " >Login <ArrowRight/> </button>  
          ):(
                        <button onClick={logOutData} className="flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100 transition-all " >LogOut <ArrowRight/> </button>  

          )
        }
         
      </div>
    </> );
}

export default Navbar;