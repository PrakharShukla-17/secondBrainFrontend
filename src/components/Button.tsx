import type { ReactElement } from "react";

export interface ButtonProps{
    variant:"primary"|"secondary",
    startIcon:ReactElement,
    text: string
}

const variantClass={
    "primary":"bg-[#8D85FF] text-[#331C74]",
    "secondary":"bg-[#5125D2] text-white",
    "mid":"bg-[#673EE5]"
}

const defaultClass="px-3 py-2 rounded font-light flex justify-center items-center cursor-pointer"



export function Button({variant,startIcon,text}:ButtonProps){
    return(
        <button className={variantClass[variant]+" "+defaultClass}>
                <div className="pr-2">
            {startIcon}
            </div>
                    {text}
        </button>
    )
}