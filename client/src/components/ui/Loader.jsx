import React, { useState, useEffect } from "react";

const Loader = () => {
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   // Simulate a delay (e.g., fetching data from an API)
  //   setTimeout(() => {
  //     setLoading(false); // Set loading to false after 3 seconds
  //   }, 3000);
  // }, []);

  return (
    <div>
      {/* Show loader while loading */}
      <div className="loader"></div> 
      {/* {loading ? (
      ) : (
        <div>Content loaded</div> // Your actual content after loading is done
      )} */}
    </div>
  );
};

export default Loader;
