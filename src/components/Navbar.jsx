import React from 'react'
import { Bell } from 'lucide-react';
import { Info } from 'lucide-react';
import { Search } from 'lucide-react';

const Navbar = ({ darkMode, setDarkMode}) => {
  return (
    <div className='flex justify-between items-center mb-8'>

        <div className='flex items-center gap-8 w-full'>
          <div className='relative flex-1'>
            <Search className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400'/>

            <input type="text" placeholder='Search Employee' className='border w-full p-3 pl-10 rounded-lg'/>
          </div>
            
          <div>
            <button onClick={() => setDarkMode(!darkMode)} className='border-1 rounded-2xl p-2'>
              Theme
            </button>
          </div>
          <div className='w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center'>
            <button className='w-6 h-6 text-gray-700'><Info size={24}/></button>
          </div>
            
          <div className='w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center'>
            <button className='w-6 h-6 text-gray-700'><Bell size={24}/></button>
          </div>
            
          <div className='w-12 h-12 rounded-full border-3 border-gray-300 flex items-center justify-center'>
            <button className='overflow-hidden rounded-full'>
              <img className='w-full h-full object-cover' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn-yNColpoY92st-4M_6pq1t60TCiltCvwKg8aIjC-sg&s=10" alt="Profile" />
            </button>
          </div>
            
        </div>
    </div>
  )
}

export default Navbar