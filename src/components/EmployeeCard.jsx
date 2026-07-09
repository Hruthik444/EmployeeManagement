import React from "react";
import { Mail, Phone } from 'lucide-react';

function EmployeeCard({ employee }) {
  return (
    <div className="bg-gray-100 rounded-2xl shadow-lg p-4 hover:shadow-xl transition-all duration-300">

        <div className="flex flex-col items-center">
            <img
                src={employee.image}
                alt=""
                className="w-20 h-20 rounded-full mb-3 object-cover border-2 border-orange-200"
            />

            <h3 className="mt-3 font-bold text-xl">
                {employee.name}
            </h3>

            <p className="text-gray-500">
                {employee.role}
            </p>
        </div>
      

      <hr className="my-3" />

        <div className="bg-white rounded-2xl">
            <div className="flex justify-between p-2">
                <div className="flex flex-col">
                    <span className="font-semibold p-2">Department:</span>
                    <span className="bg-orange-100 text-orange-500 px-6 py-1 rounded-full text-sm text-center block">
                        {employee.department}
                    </span>
                </div>
                
                <div className="flex flex-col">
                    <span className="font-semibold p-2">Hired Date</span>
                    <span className="px-3">{employee.date}</span>
                </div>
                
            </div>

            
            <p className="flex items-center gap-1 p-2 font-bold"><Mail size={16}/>{employee.email}</p>
            <p className="flex items-center gap-1 p-2 font-bold"><Phone size={16}/>{employee.phone}</p> 
        </div>
      

    </div>
  );
}

export default EmployeeCard;