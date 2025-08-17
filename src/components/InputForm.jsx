import React, { useState } from 'react'

const InputForm = ({ toggleForm, handleSubmitOut }) => {
  const [amount, setAmount] = useState(0);
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('');
  const [item, setItem] = useState('');
  const [reason, setReason] = useState('');

  const handleSubmit = (e) => {

    e.preventDefault()
    const data = {amount, date, category, item, reason}

    setAmount(0);
    setDate('');
    setCategory('');
    setItem('');
    setReason('');

    handleSubmitOut(data);

  }

  return (
    <div className='fixed left-0 top-0 bg-black opacity-50 w-screen h-screen flex justify-center items-center'>
        <form onSubmit={handleSubmit} className='bg-white rounded shadow-md p-8 w-[30%] flex'>
        <button onClick={toggleForm} className='cursor-pointer bg-gray-300 hover:bg-gray-400 rounded-4xl transition p-2'>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
        </button>

        <div>
          <h1>Amount: </h1>
          <input 
          id='amount'
          value={amount}
          onChange={(e) => {setAmount(e.target.value)}}
          type="number" 
          required/>
        </div>

        <div>
          <h1>Date</h1>
          <input
          id='date'
          value={date}
          onChange={(e) => {setDate(e.target.value)}}
          type="date" 
          required/>
        </div>

        <div>
          <h1>Category</h1>
          <select 
          name="category"
          id="category"
          value={category}
          required
          onChange={(e) => {setCategory(e.target.value)}}>
            <option value="personal">Personal</option>
            <option value="essential">Essential</option>
            <option value="groceries">Groceries</option>
            <option value="utilities">Utilities</option>
            <option value="fun">Fun</option>
          </select>
        </div>

        <div>
          <h1>Item</h1>
          <input 
          id='item'
          value={item}
          onChange={(e) => {setItem(e.target.value)}}
          type="text" 
          required/>
        </div>

        <div>
          <h1>Reason</h1>
          <input 
          id='reason'
          value={reason}
          onChange={(e) => {setReason(e.target.value)}}
          type="text"
          required />
        </div>

        <div>
          <button type='submit' className='bg-green-500 hover:bg-green-700 transition rounded-2xl p-2'>
            <span>Submit</span>
          </button>
        </div>

        </form>
    </div>
  )
}

export default InputForm