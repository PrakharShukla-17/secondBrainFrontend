import { useRef, useState } from "react"
import { CrossIcon } from "../icons/CrossIcon"
import { Button } from "./Button"
import { InputBox } from "./InputBox"
import axios from "axios"
import { BACKEND_URL } from "../config"

export interface CreateContentModalProps{
    open:boolean,
    onClose:()=>void
}

enum contentType {
    Youtube="youtube",
    Twitter="twitter"
}

export function CreateContentModal({open,onClose}:CreateContentModalProps){

    const titleRef=useRef<HTMLInputElement>(null);
    const linkRef=useRef<HTMLInputElement>(null);
    const [type,setType]=useState(contentType.Youtube);

    async function  addContent(){
        const title=titleRef.current?.value;
        const link=linkRef.current?.value;
        await axios.post(`${BACKEND_URL}/api/v1/content`,{
            link,
            title,
            type
        },{
            headers:{
                "Authorization":"Bearer "+localStorage.getItem("token")
            }
        })
    }


    return (
        <div>
            {open && <div className="w-screen h-screen fixed top-0 left-0 bg-slate-500/60 flex justify-center items-center">
                <div className="w-96 h-96 bg-white opacity-100  rounded-md text-black">
                    <div className="w-full h-1/6 bg-[#673EE5] rounded-t-md flex justify-end p-2">
                    <div onClick={onClose} className="cursor-pointer"><CrossIcon></CrossIcon></div></div>
                    <div className="w-full h-3/6 rounded-d-md flex flex-col justify-center p-3 gap-2">
                        <InputBox reference={titleRef} placeholder="Title"></InputBox>
                        <InputBox reference={linkRef} placeholder="Link"></InputBox>
                    </div>
                    <div className="h-1/6">
                        <h2 className="pl-4">Type</h2>
                        <div className="flex justify-evenly">
                            <Button text="Youtube" variant={type===contentType.Youtube?"secondary":"primary"} onClick={()=>{
                                setType(contentType.Youtube);
                            }}></Button>
                            <Button text="Twitter" variant={type===contentType.Twitter?"secondary":"primary"} onClick={()=>{
                                setType(contentType.Twitter);
                            }}></Button>
                        </div>
                    </div>
                    <div className="h-1/6 flex justify-center items-center"><Button onClick={addContent} variant="primary" startIcon={<div></div>} text="Submit"></Button></div>
                </div>
            </div>
            }
        </div>
    )
}