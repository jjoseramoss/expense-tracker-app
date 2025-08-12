import React, { useState } from 'react'
import Header from './components/Header'
import TimeCard from './components/TimeCard'
import TotalCard from './components/TotalCard'

const App = () => {
  const [totalSpent, setTotalSpent] = useState(5);

  return (

    <div>

      <Header />
      <main>
        <TimeCard />
        <TotalCard 
        total={totalSpent}/>
      </main>

    </div>

  )
}

export default App