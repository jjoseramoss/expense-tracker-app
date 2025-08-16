import React from 'react'

const AddExpenseButton = ({ toggleForm }) => {
  return (
    <div className='px-4 py-3 mt-4 flex justify-center align-middle w-full'>
        <div>
            <button className='bg-blue-500 px-3 py-2 rounded-2xl hover:bg-blue-700 text-white transition shadow-md' onClick={toggleForm}>Add Expense</button>
        </div>
        
    </div>
  )
}

export default AddExpenseButton