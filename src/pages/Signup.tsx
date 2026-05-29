import axios from "axios";
import { GlassCard } from "../components/GlassCard"
import { useRef } from "react";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";


export function Signup(){
     const usernameRef=useRef<HTMLInputElement>(null);
        const passwordRef=useRef<HTMLInputElement>(null);
    const navigate=useNavigate();
        

        async function signup(){
            const username=usernameRef.current?.value;
        const password=passwordRef.current?.value;
            console.log(username);
            console.log(password);
           await  axios.post(`${BACKEND_URL}/api/v1/signup`,{
                
                    username,
                    password
                
            })
            navigate("/login");
            alert("signup done sir")
        }

    return (
         <div className="h-screen w-full z-1 relative before:absolute before:inset-0 before:bg-[#8D85FF] before:bg-no-repeat before:-z-1 before:bg-cover text-white flex justify-center items-center">
      <GlassCard  onClick={signup} userRef={usernameRef} passwdRef={passwordRef} login={false} title='Signup' descp='welcome, pls signup to ur acc' inputText='Username' inputText2='Password'></GlassCard>
    </div>
  )
    
}