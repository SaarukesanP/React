import { useState } from "react";
import "./App.css";
import QueueForm from "./components/QueueForm.jsx";
import QueueDisplay from "./components/QueueDisplay.jsx";

export default function App() {
  const [queue, setQueue] = useState([]);

  const addToQueue = (customer) => {
    //add to queue
    setQueue([...queue, { ...customer, id: Date.now(), status: "waiting" }])
  }

  const updateStatus = (id, newStatus) => {
    setQueue(queue.map(customer =>
      customer.id === id ? { ...customer, status: newStatus } : customer
    ))
  }

  const removeFromQueue = (id) => {
    setQueue(queue.filter(customer => customer.id !== id))
  }

  return (

    <div className="app">
      <header>
        <h1>Queue Management System</h1>
        <p>manage your customers</p>
      </header>
      <main style={{ justifyContent: "center", display: "flex", gap: "5em" }}>
        <QueueForm onAdd={addToQueue} />

        <QueueDisplay
          queue={queue}
          onUpdateStatus={updateStatus}
          onRemove={removeFromQueue} />
      </main>
    </div>

  );
}