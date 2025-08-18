import React, { useState } from 'react'
import Header from './components/Header'
import TimeCard from './components/TimeCard'
import TotalCard from './components/TotalCard'
import AddExpenseButton from './components/AddExpenseButton'
import AddExpenseForm from './components/AddExpenseForm'
import ExpenseList from './components/ExpenseList'

const App = () => {
  const [totalSpent, setTotalSpent] = useState(0);
  const [isForm, setIsForm] = useState(false);
  const [expenses, setExpenses] = useState([]);

  const openForm = () => {

    setIsForm(!isForm);

  }

  const getResponse = (data) => {
    alert('Data Retrieved Succesfully');
    console.log(data);

    //add to expenses
    setExpenses([...expenses, data]);
    console.log(expenses);

    //update amount
    setTotalSpent(prevTotal => prevTotal + parseInt(data.amount));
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
          <AddExpenseForm
          toggleForm={openForm}
          handleSubmitOut={getResponse}
          />
          }
        </div>

        <ExpenseList 
        expenses={expenses}
        />

      </main>

    </div>

  )
}

export default App