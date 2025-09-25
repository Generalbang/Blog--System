/* eslint-disable react/prop-types */
function FormInput({
  label,
  name,
  type,
  onChange,
  value,
  styles,
  placeholder,
  required = false,
}) {
  const inputClasses = `
    w-full px-4 py-3 text-sm
    bg-white/50 dark:bg-gray-800/50
    border border-gray-200 dark:border-gray-700
    rounded-xl
    text-gray-900 dark:text-white
    placeholder-gray-500 dark:placeholder-gray-400
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
    transition-all duration-200
    hover:border-gray-300 dark:hover:border-gray-600
    ${styles || ""}
  `.trim();

  return (
    <div className='space-y-2'>
      {label && (
        <label
          htmlFor={name}
          className='block text-sm font-semibold text-gray-700 dark:text-gray-300'
        >
          {label}
          {required && <span className='text-red-500 ml-1'>*</span>}
        </label>
      )}
      {type === "textarea" ? (
        <textarea
          className={inputClasses}
          name={name}
          id={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={4}
        />
      ) : (
        <input
          className={inputClasses}
          type={type}
          name={name}
          id={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
        />
      )}
    </div>
  );
}

export default FormInput;
