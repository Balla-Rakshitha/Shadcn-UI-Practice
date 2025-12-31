import React, { useState } from "react";
import { Card } from "shadcn/ui";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [todoText, setTodoText] = useState("");

  const addTodo = () => {
    if (todoText.trim()) {
      setTodos([...todos, { text: todoText, completed: false }]);
      setTodoText("");
    }
  };

  const toggleTodo = (idx) => {
    const newTodos = [...todos];
    newTodos[idx].completed = !newTodos[idx].completed;
    setTodos(newTodos);
  };

  return (
    <Card className="p-4 space-y-4 shadow-lg">
      <h2 className="text-xl font-bold">Todo List</h2>
      <div className="flex gap-2">
        <input
          type="text"
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}
          placeholder="Enter todo"
          className="input input-bordered w-full"
        />
        <button onClick={addTodo} className="btn btn-primary">Add</button>
      </div>

      <div className="space-y-2">
        {todos.map((todo, idx) => (
          <Card key={idx} className="flex justify-between items-center p-2 shadow">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(idx)}
            />
            <span className={todo.completed ? "line-through" : ""}>{todo.text}</span>
          </Card>
        ))}
      </div>
    </Card>
  );
};

export default TodoList;
