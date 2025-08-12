import React from 'react'

const TotalCard = ( {total}) => {
  return (
    <div className='w-full pt-5 flex justify-center bg-blue-200'>

        <div className=''>
            <h1 className='text-4xl underline'>Total Spent: ${total}</h1>
        </div>

    </div>
  )
}

export default TotalCard