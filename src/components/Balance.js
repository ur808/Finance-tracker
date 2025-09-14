import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

function Balance({ expenses }) {
  const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const categories = ['Food', 'Transport', 'Shopping', 'Other'];
  const data = categories.map(cat => ({
    name: cat,
    value: expenses.filter(e => e.category === cat)
                  .reduce((acc, e) => acc + e.amount, 0)
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div>
      <h3>Total Spending: ${total.toFixed(2)}</h3>
      <PieChart width={300} height={300}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={80}
          fill="#8884d8"
          label
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default Balance;
