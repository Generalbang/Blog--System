/* eslint-disable react/prop-types */
function Button({
  name,
  width = "auto",
  classes = "",
  handleSubmit,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  icon = null,
  type = "button",
}) {
  // Size variants
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
    xl: "px-10 py-5 text-xl",
  };

  // Variant styles
  const variantClasses = {
    primary:
      "bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:from-primary-700 hover:to-primary-800 shadow-medium hover:shadow-large transform hover:-translate-y-0.5",
    secondary:
      "bg-white text-primary-700 border-2 border-primary-200 hover:bg-primary-50 hover:border-primary-300 shadow-medium hover:shadow-large",
    outline:
      "bg-transparent text-primary-600 border-2 border-primary-300 hover:bg-primary-50 hover:border-primary-400",
    ghost: "bg-transparent text-primary-600 hover:bg-primary-50",
    danger:
      "bg-gradient-to-r from-error-600 to-error-700 text-white hover:from-error-700 hover:to-error-800 shadow-medium hover:shadow-large transform hover:-translate-y-0.5",
    success:
      "bg-gradient-to-r from-success-600 to-success-700 text-white hover:from-success-700 hover:to-success-800 shadow-medium hover:shadow-large transform hover:-translate-y-0.5",
    warning:
      "bg-gradient-to-r from-warning-600 to-warning-700 text-white hover:from-warning-700 hover:to-warning-800 shadow-medium hover:shadow-large transform hover:-translate-y-0.5",
  };

  const baseClasses = `
    inline-flex items-center justify-center gap-2
    font-semibold rounded-xl
    transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    ${classes}
  `;

  return (
    <button
      className={baseClasses.trim()}
      type={type}
      onClick={handleSubmit}
      disabled={disabled || loading}
      style={{ width: typeof width === "number" ? `${width}px` : width }}
    >
      {loading ? (
        <div className='w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin' />
      ) : (
        <>
          {icon && <span className='flex-shrink-0'>{icon}</span>}
          {name}
        </>
      )}
    </button>
  );
}

export default Button;
