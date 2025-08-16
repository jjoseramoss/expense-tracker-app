import React, { useState } from 'react'
import Header from './components/Header'
import TimeCard from './components/TimeCard'
import TotalCard from './components/TotalCard'
import AddExpenseButton from './components/AddExpenseButton'
import InputForm from './components/InputForm'

const App = () => {
  const [totalSpent, _setTotalSpent] = useState(5);
  const [isForm, setIsForm] = useState(false);

  const openForm = () => {

    setIsForm(!isForm);

  }

  return (

    <div>

      <Header />
      <main className='bg-gray-200 h-screen'>
        <TimeCard />
        <TotalCard 
        total={totalSpent}/>
        
        <div className='flex justify-center items-center select-none'>
          <AddExpenseButton 
          toggleForm={openForm}
          />
          {isForm && 
          <InputForm
          toggleForm={openForm}/>}

        </div>

      </main>

    </div>

  )
}

export default App