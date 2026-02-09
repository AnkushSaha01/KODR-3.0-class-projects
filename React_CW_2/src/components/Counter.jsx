import React,{useState} from 'react'
import { RiAddLargeLine, RiSubtractFill } from "@remixicon/react";
const Counter = () => {
    const [count, setCount] = useState(0);
  return (
    <div className='w-1/2 h-full rounded-md shadow-lg bg-white p-10 flex flex-col gap-4'>
        <h1 className='text-2xl font-bold'>Counter Card</h1>
        <p className='text-xl'>{count}</p>
        <div className='flex gap-2'>
          <button onClick={()=>setCount(count+1)} className='bg-green-500 text-white px-2 py-2 rounded'><RiAddLargeLine /></button>
          <button onClick={()=>{
            if(count>0){
              setCount(count-1)
            }
          }} className='bg-red-500 text-white px-2 py-2 rounded'><RiSubtractFill /></button>
          <button onClick={()=>setCount(0)} className='bg-blue-500 text-white px-2 py-2 rounded'>Reset</button>
        </div>
    </div>
  )
}

export default Counter