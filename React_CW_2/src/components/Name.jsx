import React, { useState } from 'react'

const Name = () => {
  const [name, setName] = useState('Ankush')
  return (
    <div className='w-1/2 h-full rounded-md shadow-lg bg-white p-10 flex flex-col gap-4'>
      <h1 className='text-2xl font-bold'>Name Card</h1>
      <h2 className='text-xl font-semibold'>{name}</h2>
      <button onClick={()=>setName('Developer')} className='w-fit bg-green-500 text-white px-4 py-2 rounded'>Change name</button>
    </div>
  )
}

export default Name