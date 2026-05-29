import {  useRef } from "react";
import { GlassCard } from "../components/GlassCard"
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

export function Login(){
    const usernameRef=useRef<HTMLInputElement>(null);
    const passwordRef=useRef<HTMLInputElement>(null);
 const navigate=useNavigate();
    

   
   async function login(){
            const username=usernameRef.current?.value;
           const password=passwordRef.current?.value;
          
          const response= await  axios.post(`${BACKEND_URL}/api/v1/signin`,{
                
                    username,
                    password
                
            })

         const jwt=response.data.token;
        localStorage.setItem("token",jwt);
        navigate("/dashboard");
        }

    return (
         <div className="h-screen w-full z-1 relative before:absolute before:inset-0 before:bg-[#8D85FF] before:bg-no-repeat before:-z-1 before:bg-cover text-white flex justify-center items-center">
      <GlassCard onClick={login} userRef={usernameRef} passwdRef={passwordRef}  login={true} title='Login' descp='welcome, pls login to ur acc' inputText='Username' inputText2='Password'></GlassCard>
    </div>
  )
    
}