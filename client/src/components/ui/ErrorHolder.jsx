import { useState, useEffect } from "react";
// import { CircleX } from "lucide-react";

// eslint-disable-next-line react/prop-types
function ErrorHolder({ message, duration = 3000, onClose }) {
  const [visible, setVisible] = useState(true);
  // const CircleX = "X";
  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onClose) onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!visible) return null;

  return (
    <div className='fixed top-20 right-5 bg-white shadow-lg rounded-lg flex items-center p-4 space-x-3 border border-gray-200 z-100'>
      {/* <CircleX className='text-red-500' size={24} /> */}
      {/* {CircleX} */}
      <span className='text-red-400 font-medium'>{message}</span>
    </div>
  );
}

export default ErrorHolder;
