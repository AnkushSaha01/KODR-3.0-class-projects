import React, { useState } from 'react'

const Role = () => {
  const [role, setRole] =useState('Student')
  return (
    <div className='w-1/2 h-full rounded-md shadow-lg bg-white p-10 flex flex-col gap-4'>
      <h1 className='text-2xl font-bold'>User Card</h1>
      <h2 className='text-xl font-semibold'>Name: Ankush</h2>
      <h2 className='text-xl font-semibold'>Role: {role}</h2>
      <button onClick={()=>setRole('Developer')} className='w-fit bg-green-500 text-white px-2 py-2 rounded'>Change Role</button>
    </div>
  )
}

export default Role