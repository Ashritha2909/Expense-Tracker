function ExpenseList({ expenses, deleteExpense }) {
  return (
    <ul>
      {expenses.map((exp) => (
        <li key={exp.id}>
          <span>{exp.text} ({exp.category})</span>
          <span>₹{exp.amount}</span>
          <button onClick={() => deleteExpense(exp.id)}>❌</button>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;
