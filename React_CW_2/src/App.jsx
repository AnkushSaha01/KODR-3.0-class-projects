import React from 'react'
import Counter from './components/Counter'
import Name from './components/Name'
import Role from './components/Role'
import Visibility from './components/Visibility'
const App = () => {
  return (
    <div className='bg-[#f3f4f6] h-screen w-screen p-4 flex flex-col gap-4 '>
      <div className='flex gap-4 h-1/2 '>
        <Counter/>
        <Name/>
      </div>
      <div className='flex gap-4 h-1/2 '>
        <Role/>
        <Visibility/>
      </div>
    </div>
  )
}

export default App