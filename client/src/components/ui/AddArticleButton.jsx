import { FiPlus } from "react-icons/fi";
import { GlobalState } from "../../context/Context";
import { useNavigate } from "react-router-dom";

function AddArticleButton() {
  const { authState } = GlobalState();
  const navigate = useNavigate();

  if (!authState) return null;

  return (
    <button
      onClick={() => navigate("/create")}
      className='group fixed bottom-6 right-6 z-50 bg-gradient-to-r from-primary-600 to-primary-700 text-white p-4 rounded-2xl shadow-large hover:shadow-xl hover:from-primary-700 hover:to-primary-800 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105'
      aria-label='Add new article'
    >
      <FiPlus
        size={24}
        className='transition-transform duration-300 group-hover:rotate-90'
      />
    </button>
  );
}

export default AddArticleButton;
