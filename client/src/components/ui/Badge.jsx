/* eslint-disable react/prop-types */
function Badge({
  children,
  variant = "primary",
  size = "md",
  rounded = "full",
  className = "",
  ...props
}) {
  const variantClasses = {
    primary:
      "bg-gradient-to-r from-blue-500 to-purple-600 text-white border-transparent shadow-md",
    secondary:
      "bg-gradient-to-r from-gray-400 to-gray-500 text-white border-transparent shadow-md",
    success:
      "bg-gradient-to-r from-green-400 to-green-600 text-white border-transparent shadow-md",
    warning:
      "bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-transparent shadow-md",
    error:
      "bg-gradient-to-r from-red-400 to-red-600 text-white border-transparent shadow-md",
    outline:
      "bg-white/50 text-blue-600 border-blue-200 dark:bg-gray-800/50 dark:text-blue-400 dark:border-blue-700",
    ghost:
      "bg-white/30 text-gray-700 border-transparent dark:bg-gray-800/30 dark:text-gray-300",
  };

  const sizeClasses = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1 text-sm",
    lg: "px-4 py-2 text-base",
  };

  const roundedClasses = {
    none: "rounded-none",
    sm: "rounded",
    md: "rounded-lg",
    lg: "rounded-xl",
    full: "rounded-full",
  };

  const baseClasses = `
    inline-flex items-center justify-center
    font-medium border
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${roundedClasses[rounded]}
    ${className}
  `.trim();

  return (
    <span className={baseClasses} {...props}>
      {children}
    </span>
  );
}

export default Badge;
