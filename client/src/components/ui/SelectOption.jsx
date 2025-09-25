import { useState } from "react";

// eslint-disable-next-line react/prop-types
function SelectOption({ label, name, category, value, setSelectedCategory }) {
  const [options, setOptions] = useState(category);
  // useEffect(() => {
  //   for (const option of category) {
  //     setOptions((prev) => prev, option);
  //     console.log(option);
  //   }
  // }, []);
  // <option value=''>lorem lorem lorem</option>;
  // console.log(...options);
  return (
    <div>
      <label className='capitalize' htmlFor={label}>
        {label}
      </label>
      <br />
      <select
        name={name}
        id={name}
        // className='min-w-[130px] h-8 border-2 border-gray-400 rounded'
        className='min-w-[150px] h-12 border-2 border-gray-300 rounded-lg px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200'
        value={value}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value='' disabled className='text-gray-400'>
          Select a category
        </option>
        {options.map((option, i) => (
          <option key={i} value={option} className='text-gray-900 capitalize'>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SelectOption;
