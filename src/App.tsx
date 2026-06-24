import { useState } from "react";
import "./App.css";

interface Expense {
  category: string;
  value: number;
}

interface Goal {
  title: string;
  target: number;
  saved: number;
}

export default function App() {
  const [income] = useState<number>(3500);

  const [expenses, setExpenses] = useState<Expense[]>([
    { category: "Moradia", value: 1000 },
    { category: "Mercado", value: 650 },
    { category: "Transporte", value: 300 },
    { category: "Lazer", value: 450 },
  ]);

  const [goal] = useState<Goal>({
    title: "Comprar Notebook",
    target: 5000,
    saved: 1800,
  });

  const [category, setCategory] = useState("");
  const [value, setValue] = useState<number | "">("");

  const totalExpenses = expenses.reduce((acc, item) => acc + item.value, 0);

  const balance = income - totalExpenses;

  const addExpense = () => {
    if (!category || !value) return;

    setExpenses([...expenses, { category, value: Number(value) }]);

    setCategory("");
    setValue("");
  };

  const highestExpense = [...expenses].sort((a, b) => b.value - a.value)[0];

  const progress = (goal.saved / goal.target) * 100;

  return (
    <div className="container">
      <h1 className="titulo">
        💰 Educador Financeiro Para Investidores iniciantes
      </h1>

      <div className="cards">
        <div className="card">
          <h3>Renda</h3>
          <p>R$ {income.toFixed(2)}</p>
        </div>

        <div className="card">
          <h3>Gastos</h3>
          <p>R$ {totalExpenses.toFixed(2)}</p>
        </div>

        <div className="card">
          <h3>Saldo</h3>
          <p>R$ {balance.toFixed(2)}</p>
        </div>
      </div>

      <div className="section">
        <h2>Adicionar gasto</h2>

        <input
          placeholder="Categoria (ex: Lazer)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="number"
          placeholder="Valor"
          value={value}
          onChange={(e) =>
            setValue(e.target.value === "" ? "" : Number(e.target.value))
          }
        />

        <button onClick={addExpense}>Adicionar</button>
      </div>

      <div className="section">
        <h2>Gastos do mês</h2>

        {expenses.map((item, index) => (
          <div className="expense" key={index}>
            <span>{item.category}</span>
            <span>R$ {item.value.toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="section">
        <h2>⚠️ Alertas Inteligentes</h2>

        {highestExpense && (
          <div className="alert">
            Seu maior gasto foi em <b>{highestExpense.category}</b> (R${" "}
            {highestExpense.value.toFixed(2)})
          </div>
        )}

        {balance < income * 0.2 && (
          <div className="alert">
            Atenção: você está com pouco saldo disponível este mês.
          </div>
        )}
      </div>

      <div className="section">
        <h2>🎯 Meta Financeira</h2>

        <p>{goal.title}</p>

        <progress value={goal.saved} max={goal.target} />

        <p>
          R$ {goal.saved} de R$ {goal.target}
        </p>

        <p>{progress.toFixed(1)}% concluído</p>
      </div>

      <div className="section">
        <h2>💡 Dicas Financeiras</h2>

        <ul>
          <li>Evite compras por impulso</li>
          <li>Defina um limite mensal de gastos</li>
          <li>Guarde pelo menos 10% da renda</li>
          <li>Revise seus gastos toda semana</li>
        </ul>
      </div>
    </div>
  );
}
