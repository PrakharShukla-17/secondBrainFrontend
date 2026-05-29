
export interface InputBoxProps{
    placeholder:string,
    reference?:any
}

export function InputBox({placeholder,reference}:InputBoxProps){
    return (
        <div className="w-full  h-1/2  p-2">
            <input ref={reference} className="border-2 outline-none w-full p-2 rounded-md" type="text" placeholder={placeholder} />
        </div>
    )
}