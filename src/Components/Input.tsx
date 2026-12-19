import type { RefObject } from "react";

interface InputProps{
    placeholder:string,
    referance?: RefObject<HTMLInputElement | null>,
    type?: string
}

export function Input({placeholder, referance, type = "text"}:InputProps){
    
    return <div>
        <input ref={referance} placeholder={placeholder} type={type} className="px-4 py-2 border rounded-3xl m-2 w-full max-w-sm">
        </input>
    </div>
}