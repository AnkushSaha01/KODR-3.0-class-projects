import React,{useState} from 'react'

const Visibility = () => {
    const [visible, setVisible] = useState(true)
  return (
    <div className='w-1/2 h-full rounded-md shadow-lg bg-white p-10 flex flex-col gap-4'>
      <h1 className='text-2xl font-bold'>Visibility</h1>
      <button onClick={()=>{
        setVisible(!visible) 
        
      }} className='w-fit bg-green-500 text-white px-2 py-2 rounded'>{visible ? 'Hide messege' : 'Show messege'}</button>
       <p className={visible ? 'text-sm text-red-500 px-4 py-4 bg-red-100 border-red-500 border-[1px] border-dashed rounded-md ' : 'hidden'}>This messege is from useState variable</p>
    </div>
  )
}

export default Visibility