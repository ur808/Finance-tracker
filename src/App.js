import React, { useState, useEffect } from 'react';
import AddExpense from './components/AddExpense';
import ExpenseList from './components/ExpenseList';
import Balance from './components/Balance';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const storedExpenses = JSON.parse(localStorage.getItem('expenses'));
    if(storedExpenses) setExpenses(storedExpenses);
  }, []);

  // Update localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (index) => {
    const updatedExpenses = expenses.filter((_, i) => i !== index);
    setExpenses(updatedExpenses);
  };

  return (
    <div className="App">
      <h2>Mini Finance Tracker</h2>
      <Balance expenses={expenses} />
      <AddExpense addExpense={addExpense} />
      <ExpenseList expenses={expenses} deleteExpense={deleteExpense} />
    </div>
  );
}

export default App;
