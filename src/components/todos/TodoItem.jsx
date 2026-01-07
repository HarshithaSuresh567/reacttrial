import { useState } from "react";
import { updateTodo, deleteTodo } from "../../services/todo.service";
import UpdateTodoModal from "./UpdateTodoModal";
import { Button } from "../ui/button";

const TodoItem = ({ todo, refresh }) => {
  const [open, setOpen] = useState(false);

  const toggleStatus = async () => {
    await updateTodo(todo.id, { completed: !todo.completed });
    refresh();
  };

  const handleDelete = async () => {
    await deleteTodo(todo.id);
    refresh();
  };

  return (
    <div className="flex justify-between items-center border p-2 rounded">
      <span
        onClick={toggleStatus}
        className={`cursor-pointer ${
          todo.completed ? "line-through text-gray-500" : ""
        }`}
      >
        {todo.title}
      </span>

      <div className="flex gap-2">
        <Button variant="outline" onClick={() => setOpen(true)}>
          Edit
        </Button>
        <Button variant="destructive" onClick={handleDelete}>
          Delete
        </Button>
      </div>

      <UpdateTodoModal
        open={open}
        setOpen={setOpen}
        todo={todo}
        refresh={refresh}
      />
    </div>
  );
};

export default TodoItem;
