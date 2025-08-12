import React, { useState } from 'react'

function getDate() {
    const today = new Date();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();
    const date = today.getDate();
    return `${month}-${date}-${year}`;
}

const TimeCard = () => {
    const [currentDate, setCurrentDate] = useState(getDate());

  return (
    <div className='w-full flex justify-center '>
        <div className='px-6 py-4 rounded-4xl bg-gray-300 mt-4'>
            <h1 className='text-2xl font-light'>Today: <span>{currentDate}</span></h1>
        </div>
    </div>
)
}

export default TimeCard