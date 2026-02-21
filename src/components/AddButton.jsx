import { useDispatch } from "react-redux";
import { openModal } from "../slice/todoSlice";
import { FaPlus } from "react-icons/fa6";

function AddButton() {
  const dispatch = useDispatch();

  return (
    <button
      onClick={() => dispatch(openModal())}
      className="absolute bottom-4 right-5 bg-blue-500 text-white w-12 h-12 rounded-full text-2xl flex justify-center items-center"
    >
      <FaPlus />
    </button>
  );
}

export default AddButton;
