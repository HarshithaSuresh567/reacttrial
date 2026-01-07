import { useEffect, useState } from "react";
import { getTodos } from "../../services/todo.service";
import { useAuth } from "../../context/AuthContext";

const Sidebar = () => {
  const { user } = useAuth();
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    if (user) {
      getTodos(user.uid).then(setTodos);
    }
  }, [user]);

  return (
    <aside className="w-64 border-r p-4">
      <h2 className="font-semibold mb-4">Your Todos</h2>

      <ul className="space-y-2">
        {todos.map(todo => (
          <li
            key={todo.id}
            className="p-2 border rounded cursor-pointer hover:bg-gray-100"
          >
            {todo.title}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
