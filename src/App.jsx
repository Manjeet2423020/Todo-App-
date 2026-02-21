import { useSelector } from "react-redux";
import TodoContainer from "./components/TodoContainer";
import TodoModal from "./components/TodoModal";

function App() {
  const isModalOpen = useSelector((state) => state.todo.isModalOpen);

  return (
    <div className="min-h-screen bg-blue-200 flex items-center justify-center">
      <TodoContainer />

      {isModalOpen && <TodoModal />}
    </div>
  );
}

export default App;
