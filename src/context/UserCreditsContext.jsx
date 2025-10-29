import { useAuth } from "@clerk/clerk-react";
import { Children, createContext, useCallback, useEffect, useState } from "react";
import { apiEndPoints } from "../Util";
import toast from "react-hot-toast";
import axios from "axios";

export const UserCreditsContext=createContext();
 
export const UserCreditsProvider=({children})=>{
  const[credits,setCredits]=useState(5);
  const[loading,setLoading] =useState(false);
  const{getToken,isSignedIn}=useAuth();

  //fetching user credits function

  const fetchUserCredits=useCallback(async()=>{
     if(!isSignedIn) return;
     setLoading(true);
     try{
      const token=await getToken();
      const response= await axios.get(apiEndPoints.GET_CREDITS,{headers:{Authorization:`Bearer ${token}`}})
        if(response.status===200){
          console.log(response.data)
                 setCredits(response.data.credits)

        }
        else{
          console.log(response)
          toast.error("unable to get the credits")
        }
     }catch(error){
       console.log("error fetching the user credits",error)
     }finally{
      setLoading(false);
     }
  },[getToken,isSignedIn]);

  useEffect(()=>{
     if(isSignedIn){
       fetchUserCredits();
     }
  },[fetchUserCredits,isSignedIn]);

  //update userCredits function

  const updateCredits=useCallback(newCredits=>{
     console.log("updating the credits",newCredits);
     setCredits(newCredits)
     
  },[])
  const contextValue={
    credits,
    setCredits,
    fetchUserCredits,
    updateCredits
     
  }

  return(
      <UserCreditsContext.Provider value={contextValue}>
          {children}
      </UserCreditsContext.Provider>
  )
}