/* eslint-disable react/prop-types */
function LoadingSpinner({
  size = "md",
  color = "primary",
  className = "",
  text = null,
}) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
    xl: "w-16 h-16",
  };

  const colorClasses = {
    primary: "border-primary-600",
    secondary: "border-secondary-600",
    white: "border-white",
    gray: "border-gray-600",
  };

  const spinnerClasses = `
    border-4 border-t-transparent rounded-full animate-spin
    ${sizeClasses[size]}
    ${colorClasses[color]}
    ${className}
  `.trim();

  return (
    <div className='flex flex-col items-center justify-center gap-3'>
      <div className={spinnerClasses} />
      {text && <p className='text-sm text-gray-600 font-medium'>{text}</p>}
    </div>
  );
}

export default LoadingSpinner;
