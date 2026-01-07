import { useEffect, useState } from "react";
import { addTodo, getTodos } from "../../services/todo.service";
import { useAuth } from "../../context/AuthContext";
import TodoItem from "./TodoItem";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const TodoList = () => {
  const { user } = useAuth();
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTodos = async () => {
    const data = await getTodos(user.uid);
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAdd = async () => {
    if (!title) return;
    await addTodo(user.uid, { title, completed: false });
    setTitle("");
    fetchTodos();
  };

  return (
    <main className="flex-1 p-6">
      <div className="flex gap-2 mb-4">
        <Input
          placeholder="New Todo..."
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <Button onClick={handleAdd}>Add</Button>
      </div>

      <div className="space-y-2">
        {todos.map(todo => (
          <TodoItem key={todo.id} todo={todo} refresh={fetchTodos} />
        ))}
      </div>
    </main>
  );
};

export default TodoList;
