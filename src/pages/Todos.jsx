import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import TodoList from "../components/todos/TodoList";
import Footer from "../components/layout/Footer";

const Todos = () => {
  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <TodoList />
      </div>
      <Footer />
    </div>
  );
};

export default Todos;
