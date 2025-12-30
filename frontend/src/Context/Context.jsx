import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
export const transfer = createContext(null);
 export const useContextValues =  ()=>{
     let value = useContext(transfer);
     return value;
 }

export const PropsProvider = (props)=>{
    const [data, setData ] = useState(null);
    const[loggedIn, setLoggedIn] = useState(false);
   const sendVAlue = { data, setData, loggedIn, setLoggedIn, backendUrl };

    const getUserData = async()=>{
    if(loggedIn == true){
        try{
            let res = await axios.post(backendUrl + "/api/auth/getUserData" , {}, {withCredentials: true});
            console.log( "user data from context", res.data.message);
             if(res.data.success == true){
                 setData(res.data.message);
             }
             else{
                alert("something went wrong");
             }
        }
        catch(err){
            alert(err.message);
        }
    }
 }
 useEffect(()=>{
    getUserData();
 }, [loggedIn] );

   return (
       <>
       <transfer.Provider value={sendVAlue} > { props.children } </transfer.Provider>

    </>
  )
}