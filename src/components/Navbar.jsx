import React from 'react'
import { Bell } from 'lucide-react';
import { Info } from 'lucide-react';
import { Search } from 'lucide-react';

const Navbar = () => {
  return (
    <div className='flex justify-between items-center mb-8'>

        <div className='flex items-center gap-8'>
          <div className='relative'>
            <Search className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400'/>

            <input type="text" placeholder='Search Employee' className='border w-[1000px] p-3 pl-10 rounded-lg'/>
          </div>
            
            <button ><Info size={32}/></button>
            <button ><Bell size={32}/></button>
            <button className='w-10 h-10 overflow-hidden rounded-full'><img className='w-full h-full object-cover' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn-yNColpoY92st-4M_6pq1t60TCiltCvwKg8aIjC-sg&s=10" alt="Profile" /></button>
        </div>
    </div>
  )
}

export default Navbar