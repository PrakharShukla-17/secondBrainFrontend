import type { ReactElement } from "react";

export interface SidebarItemsProps{
    icon:ReactElement,
    text:string
}

export function SidebarItems({icon,text}:SidebarItemsProps){
    return (
        <div className="w-full  hover:bg-[#8D85FF] transition duration-300 cursor-pointer flex items-center rounded">
           <div className="p-2">{icon}</div> 
           <div className="p-2">{text}</div> 
        </div>
    )
}