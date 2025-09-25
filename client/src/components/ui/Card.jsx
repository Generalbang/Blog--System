/* eslint-disable react/prop-types */
function Card({
  children,
  className = "",
  padding = "lg",
  shadow = "medium",
  rounded = "2xl",
  hover = true,
  onClick = null,
  ...props
}) {
  const paddingClasses = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
    xl: "p-10",
  };

  const shadowClasses = {
    none: "",
    sm: "shadow-sm",
    medium: "shadow-medium",
    large: "shadow-large",
    xl: "shadow-xl",
  };

  const roundedClasses = {
    none: "",
    sm: "rounded-lg",
    md: "rounded-xl",
    lg: "rounded-2xl",
    xl: "rounded-3xl",
  };

  const Component = onClick ? "button" : "div";

  const baseClasses = `
    glass
    ${paddingClasses[padding]}
    ${shadowClasses[shadow]}
    ${roundedClasses[rounded]}
    ${
      hover
        ? "hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
        : ""
    }
    ${
      onClick
        ? "cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        : ""
    }
    ${className}
  `.trim();

  return (
    <Component className={baseClasses} onClick={onClick} {...props}>
      {children}
    </Component>
  );
}

export default Card;
