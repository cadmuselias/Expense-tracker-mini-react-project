import { useState } from "react";

const initialExpenses = [
  {
    id: 1,
    name: "Groceries",
    amount: 85.5,
    category: "Food",
  },
  {
    id: 2,
    name: "Coffee",
    amount: 5.75,
    category: "Drink",
  },
  {
    id: 3,
    name: "Headphones",
    amount: 129.99,
    category: "Electronics",
  },
  {
    id: 4,
    name: "Restaurant Dinner",
    amount: 67.8,
    category: "Food",
  },
  {
    id: 5,
    name: "Bubble Tea",
    amount: 6.5,
    category: "Drink",
  },
  {
    id: 6,
    name: "Phone Charger",
    amount: 24.99,
    category: "Electronics",
  },
  {
    id: 7,
    name: "Pizza",
    amount: 18.99,
    category: "Food",
  },
  {
    id: 8,
    name: "Soda",
    amount: 2.5,
    category: "Drink",
  },
  {
    id: 9,
    name: "Earphones",
    amount: 45.0,
    category: "Electronics",
  },
  {
    id: 10,
    name: "Sandwich",
    amount: 8.75,
    category: "Food",
  },
];

export default function App() {
  const [showHide, setShowHide] = useState(false);
  function handleShowForm() {
    setShowHide((showHide) => !showHide);
  }
  //
  const [items, setItems] = useState([]);
  function handleAddItem(item) {
    // It's better to update both states using the new array
    setItems((prevItems) => [...prevItems, item]);
  }
  //
  const [filterItems, setFilterItems] = useState(items);
  function handleFilterItems(select) {
    if (select === "All") {
      setFilterItems(items);
    } else {
      setFilterItems(items.filter((item) => item.category === select));
    }
  }
  //
  function handleItemRemove(id) {
    setItems((items) => items.filter((item) => item.id !== id));
    setFilterItems((items) => items.filter((item) => item.id !== id));
  }

  return (
    <div className="app">
      <Header />
      <button className="btn btn-show" onClick={handleShowForm}>
        {showHide ? "Hide Form" : "Show Form"}
      </button>
      {showHide ? <AddExpense onAddItem={handleAddItem} /> : ""}
      <TotalSpent items={items} />
      <CatagoriesFilter onFilterItems={handleFilterItems} />
      <ExpenseList items={filterItems} onItemRemove={handleItemRemove} />
    </div>
  );
}

function Header() {
  return <h1 className="h1">💰 Expense Tracker</h1>;
}

function AddExpense({ onAddItem }) {
  const [expense, setExpense] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  function handleExpenseSubmit(e) {
    e.preventDefault();
    if (!expense || !amount) return alert("Please fill all fields!");

    const newItem = {
      id: crypto.randomUUID(),
      name: expense,
      amount,
      category,
    };

    onAddItem(newItem);

    setExpense("");
    setAmount("");
    setCategory("Food");
  }
  return (
    <div>
      <form className="form-add-expense" onSubmit={handleExpenseSubmit}>
        <label className="form-label" htmlFor="expenseName">
          Expense Name:
        </label>
        <input
          value={expense}
          onChange={(e) => setExpense(e.target.value)}
          className="form-input"
          type="text"
          id="expenseName"
        />

        <label className="form-label" htmlFor="amount">
          Amount:
        </label>
        <input
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="form-input"
          type="text"
          id="amount"
        />

        <label className="form-label" htmlFor="category">
          Category:
        </label>
        <select
          value={category}
          onClick={(e) => setCategory(e.target.value)}
          className="form-select"
          id="category"
        >
          <option value="Food">Food</option>
          <option value="Drink">Drink</option>
          <option value="Electronics">Electronics</option>
        </select>
        <button className="btn">Add Expense</button>
      </form>
    </div>
  );
}

function TotalSpent({ items }) {
  const totalSpent = items.reduce((acc, cur) => {
    return acc + cur.amount;
  }, 0);
  return (
    <div className="total-spent">
      <h2>{`Total spent: ${totalSpent.toFixed(2)}`}</h2>
    </div>
  );
}

function CatagoriesFilter({ onFilterItems }) {
  // const [catagory,setCatagory] = useState("");
  return (
    <div className="categories-filter">
      <label className="form-label" htmlFor="category">
        Filter:
      </label>
      <select
        className="form-select"
        id="category"
        onChange={(e) => onFilterItems(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Food">Food</option>
        <option value="Drink">Drink</option>
        <option value="Electronics">Electronics</option>
      </select>
    </div>
  );
}

function ExpenseList({ items, onItemRemove }) {
  // const expenses = initialExpenses;
  return (
    <ul>
      {items.map((items) => (
        <ExpenseItem key={items.id} items={items} onItemRemove={onItemRemove} />
      ))}
    </ul>
  );
}

function ExpenseItem({ items, onItemRemove }) {
  return (
    <li className="expense-item">
      <span>{items?.name}</span>
      <span>{items?.amount}</span>
      <span>{items?.category}</span>
      <button className="delete-btn" onClick={() => onItemRemove(items.id)}>
        ❌
      </button>
    </li>
  );
}
