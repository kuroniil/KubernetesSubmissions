import { useState } from "react";
import "./app.css";
import { useEffect } from "react";
import { clearInterval } from "node:timers";

function App() {
  const [todos, setTodos] = useState([]);
  const [healthy, setHealthy] = useState(true);
  const [newTodoContent, setNewTodoContent] = useState("");

  useEffect(() => {
    const fetchHealthy = async () => {
      const res = await fetch("/api/ishealthy");
      const isHealthy = await res.json();
      setHealthy(isHealthy.isHealthy);
    };
    const fetchTodos = async () => {
      const res = await fetch("/api/todos");
      const fetchedTodos = await res.json();
      setTodos(fetchedTodos);
    };
    fetchTodos();
    const interval = setInterval(fetchHealthy, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSend = async (event) => {
    event.preventDefault();
    const newTodo = { content: newTodoContent };
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newTodo),
    });
    const data = await res.json();
    const updatedTodos = todos.concat(data);
    setTodos(updatedTodos);
    setNewTodoContent("");
  };

  const handleBreak = async () => {
    await fetch("/api/break");
    setHealthy(false);
  };

  if (!healthy) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h1>System Failure</h1>
        <p>The todo app is currently unhealthy. Please wait for recovery.</p>
      </div>
    );
  } else
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h1>Todo app</h1>
        <img
          style={{
            maxHeight: "400px",
            maxWidth: "400px",
            padding: "10px",
            borderRadius: "5%",
          }}
          src="/files/image.jpg"
        />
        <form onSubmit={handleSend}>
          <input
            value={newTodoContent}
            onChange={(e) => setNewTodoContent(e.target.value)}
            placeholder="Enter a new todo (max 140 characters)"
            maxLength={140}
            required
          />
          <button type="submit">Send</button>
        </form>
        <h2>Todos</h2>
        <div>
          {todos.map((todo) => (
            <div className="todo">{todo.content}</div>
          ))}
        </div>
        <button onClick={handleBreak}>Break the app</button>
      </div>
    );
}

export default App;
