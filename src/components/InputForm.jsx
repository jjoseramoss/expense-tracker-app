import React, { useState } from 'react'

const InputForm = ({ toggleForm }) => {
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('');
  const [item, setItem] = useState('');
  const [reason, setReason] = useState('');

  return (
    <div className='fixed left-0 top-0 bg-black opacity-50 w-screen h-screen flex justify-center items-center'>
        <form className='bg-white rounded shadow-md p-8 w-[30%] flex'>
        <button onClick={toggleForm} className='cursor-pointer bg-gray-300 hover:bg-gray-400 rounded-4xl transition p-2'>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
        </button>

        <div>
          <h1>Amount: </h1>
          <input type="number" />
        </div>

        <div>
          <h1>Date</h1>
          <input type="date" />
        </div>

        <div>
          <h1>Category</h1>
          <select name="expense" id="expense">
            <option value="personal">Personal</option>
            <option value="essential">Essential</option>
            <option value="groceries">Groceries</option>
            <option value="utilities">Utilities</option>
            <option value="fun">Fun</option>
          </select>
        </div>

        <div>
          <h1>Item</h1>
          <input type="text" />
        </div>

        <div>
          <h1>Reason</h1>
          <input type="text" />
        </div>

        </form>
    </div>
  )
}

export default InputForm