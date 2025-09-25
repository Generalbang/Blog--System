import { useNavigate } from "react-router";
function BackButton() {
  const navigate = useNavigate();
  const navigateBack = () => {
    navigate(-1);
  };
  return (
    <button
      className={`w-[] h-8 mt-2 px-6 font-semibold rounded-md bg-blue-400 text-white rounded hover:bg-blue-300`}
      type='submit'
      onClick={navigateBack}
    >
      &larr; Back
    </button>
  );
}

export default BackButton;
