import { Logo } from "../icons/Logo";
import { Twitter } from "../icons/Twitter";
import { Youtube } from "../icons/Youtube";
import { SidebarItems } from "./SidebarItems";


export function Sidebar(){
    return (
        <div className="h-screen fixed top-0 left-0 w-64">
                <div className="pl-3 text-[#5125D2] font-semibold text-2xl mt-5 flex items-center">
                    SecondBrain
                    <div className="p-2"><Logo></Logo></div>
                    </div>

                <div className="flex flex-col p-1 mt-8 gap-2 p-2">
                    <SidebarItems icon={<Twitter></Twitter>} text="Twitter"></SidebarItems>
                    <SidebarItems icon={<Youtube></Youtube>} text="Youtube"></SidebarItems>
                    
                </div>
        </div>
    )
}