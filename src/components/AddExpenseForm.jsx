import React, { useState } from 'react'

const AddExpenseForm = ({ toggleForm, handleSubmitOut }) => {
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
    <div className='fixed left-0 top-0 bg-black opacity-50 w-screen h-screen flex justify-center items-center z-50'>
        <form onSubmit={handleSubmit} className=' bg-white rounded shadow-md p-8 w-[40vw] max-w-md  flex flex-col relative'>
        <button onClick={toggleForm} className='absolute right-4 top-4 cursor-pointer bg-gray-300 hover:bg-gray-400 rounded-full transition p-2'>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
        </button>

        <div className='mb-4 flex flex-col'>
          <label htmlFor='amount' className='mb-1 font-semibold'>Amount: </label>
          <input 
          id='amount'
          value={amount}
          onChange={(e) => {setAmount(e.target.value)}}
          type="number" 
          required
          className='border rounded p-2'/>
        </div>

        <div className='mb-4 flex flex-col' >
          <label htmlFor='date' className='mb-1 font-semibold'>Date</label>
          <input
          id='date'
          value={date}
          onChange={(e) => {setDate(e.target.value)}}
          type="date" 
          required
          className='border rounded p-2'/>
        </div>

        <div className='mb-4 flex flex-col'>
          <label htmlFor='category' className='mb-1 font-semibold'>Category</label>
          <select 
          name="category"
          id="category"
          value={category}
          required
          className='border rounded p-2'
          onChange={(e) => {setCategory(e.target.value)}}>
            <option value="personal">Personal</option>
            <option value="essential">Essential</option>
            <option value="groceries">Groceries</option>
            <option value="utilities">Utilities</option>
            <option value="fun">Fun</option>
          </select>
        </div>

        <div className='mb-4 flex flex-col'>
          <label htmlFor='item' className='mb-1 font-semibold'>Item</label>
          <input 
          id='item'
          value={item}
          onChange={(e) => {setItem(e.target.value)}}
          type="text" 
          required
          className='border rounded p-2'/>
        </div>

        <div className='mb-4 flex flex-col'>
          <label htmlFor='reason' className='mb-1 font-semibold'>Reason</label>
          <input 
          id='reason'
          value={reason}
          onChange={(e) => {setReason(e.target.value)}}
          type="text"
          required 
          className='border rounded p-2'/>
        </div>

        <div>
          <button type='submit' className='bg-green-500 hover:bg-green-600 transition text-white rounded-2xl p-2 mt-4'>
            <span>Submit</span>
          </button>
        </div>

        </form>
    </div>
  )
}

export default AddExpenseForm