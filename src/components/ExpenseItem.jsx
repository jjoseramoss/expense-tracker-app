import React from 'react'

const ExpenseItem = ({ expense, id}) => {
  return (
    <div key={id}>
        <h1>{expense.amount}</h1>
        <p>{expense.item}</p>
    </div>
  )
}

export default ExpenseItem