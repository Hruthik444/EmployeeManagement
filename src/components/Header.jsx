import React from 'react'

const Header = () => {
  return (
    <div className='flex justify-between items-center mb-8'>
        <h2 className='text-4xl font-bold'>All Employees</h2>

        <div className='space-x-3'>
            <button className='border px-5 py-2 rounded'>Filter</button>
            <button className='bg-orange-500 text-white px-5 py-2 rounded'>+ Add Candidate</button>
        </div>
    </div>
  )
}

export default Header