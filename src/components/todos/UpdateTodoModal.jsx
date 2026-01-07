import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useState } from "react";
import { updateTodo } from "../../services/todo.service";

const UpdateTodoModal = ({ open, setOpen, todo, refresh }) => {
  const [title, setTitle] = useState(todo.title);

  const handleUpdate = async () => {
    await updateTodo(todo.id, { title });
    refresh();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Todo</DialogTitle>
        </DialogHeader>

        <Input value={title} onChange={e => setTitle(e.target.value)} />
        <Button onClick={handleUpdate}>Save</Button>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateTodoModal;
