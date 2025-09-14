import React from 'react';

function ExpenseList({ expenses, deleteExpense }) {
  return (
    <div>
      <h3>Expenses:</h3>
      <ul>
        {expenses.map((exp, index) => (
          <li key={index}>
            {exp.name} - ${exp.amount} ({exp.category})
            <button onClick={() => deleteExpense(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseList;
