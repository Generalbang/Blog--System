/* eslint-disable react/prop-types */
function Input({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  helperText,
  disabled = false,
  required = false,
  icon = null,
  className = "",
  size = "md",
  variant = "default",
  ...props
}) {
  const sizeClasses = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-3 text-base",
    lg: "px-5 py-4 text-lg",
  };

  const variantClasses = {
    default: "border-gray-300 focus:border-primary-500 focus:ring-primary-500",
    error: "border-error-300 focus:border-error-500 focus:ring-error-500",
    success:
      "border-success-300 focus:border-success-500 focus:ring-success-500",
  };

  const baseInputClasses = `
    w-full rounded-xl border-2 bg-white text-gray-900
    transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-0
    disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed
    ${sizeClasses[size]}
    ${variantClasses[error ? "error" : variant]}
    ${icon ? "pl-12" : ""}
    ${className}
  `.trim();

  const labelClasses = "block text-sm font-semibold text-gray-700 mb-2";
  const helperTextClasses = "text-sm mt-1";
  const errorTextClasses = "text-error-600";
  // eslint-disable-next-line no-unused-vars
  const successTextClasses = "text-success-600";

  return (
    <div className='space-y-2'>
      {label && (
        <label className={labelClasses}>
          {label}
          {required && <span className='text-error-500 ml-1'>*</span>}
        </label>
      )}

      <div className='relative'>
        {icon && (
          <div className='absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none'>
            <span className='text-gray-400'>{icon}</span>
          </div>
        )}

        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={baseInputClasses}
          {...props}
        />
      </div>

      {error && (
        <p className={`${helperTextClasses} ${errorTextClasses}`}>{error}</p>
      )}

      {helperText && !error && (
        <p className={`${helperTextClasses} text-gray-500`}>{helperText}</p>
      )}
    </div>
  );
}

export default Input;
