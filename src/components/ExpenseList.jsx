import React from 'react'
import ExpenseItem from './ExpenseItem'

const ExpenseList = ( {expenses} ) => {
  return (
    <div>
        {expenses.map((expense, index) => (
            <ExpenseItem 
                expense={expense}
                id={index}
            />
        ))}
    </div>
  )
}

export default ExpenseList