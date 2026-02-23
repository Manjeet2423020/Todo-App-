import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, closeModal, updateTodo } from "../slice/todoSlice";

function TodoModal() {
  const dispatch = useDispatch();
  const editTodo = useSelector((state) => state.todo.editTodo);
  const [text, setText] = useState("");

  useEffect(() => {
    if (editTodo) {
      setText(editTodo.title);
    }
  }, [editTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editTodo) {
      dispatch(updateTodo({ ...editTodo, title: text }));
    } else {
      dispatch(addTodo(text));
    }

    setText("");
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg w-80">
        <h2 className="text-lg font-bold mb-4">
          {editTodo ? "Edit Todo" : "Add Todo"}
        </h2>

        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border w-full p-2 mb-4"
          placeholder="Enter todo..."
        />

        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded w-full"
          >
            {editTodo ? "Update" : "save"}
          </button>

          <button
            type="button"
            onClick={() => dispatch(closeModal())}
            className="bg-gray-400 text-white px-4 py-2 rounded w-full"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default TodoModal;
