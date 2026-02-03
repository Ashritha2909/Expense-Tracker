function Summary({ expenses }) {
  const income = expenses
    .filter(exp => exp.amount > 0)
    .reduce((acc, exp) => acc + exp.amount, 0);

  const expense = expenses
    .filter(exp => exp.amount < 0)
    .reduce((acc, exp) => acc + exp.amount, 0);

  return (
    <div className="summary">
      <h3>Balance: ₹{income + expense}</h3>
      <p>Income: ₹{income}</p>
      <p>Expenses: ₹{Math.abs(expense)}</p>
    </div>
  );
}

export default Summary;
