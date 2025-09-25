import { useEffect, useState } from "react";
import { GlobalState } from "../../context/Context";

function MyArticles() {
  const { blogs, authorID } = GlobalState();
  const [myArticles, setMyArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const currentUserArticles = blogs.filter(
      (article) => article?.author?._id === authorID
    );
    setMyArticles(currentUserArticles);
    setLoading(false);
  }, [authorID, blogs]);

  const handleEdit = (articleId) => {
    console.log("Editing article:", articleId);
    // Add navigation or modal opening logic here
  };

  const handleDelete = (articleId) => {
    console.log("Deleting article:", articleId);
    // Add confirmation and API call here
  };

  if (loading) {
    return (
      <div className='flex justify-center items-center h-64 text-lg text-gray-600'>
        Loading your articles...
      </div>
    );
  }

  if (myArticles.length === 0) {
    return (
      <div className='text-center text-gray-500 text-lg mt-10'>
        No articles found for this author.
      </div>
    );
  }

  return (
    // <div className='md:max-w-4xl mx-auto px-4 py-2'>
    // <div className='w-full max-w-screen-sm sm:max-w-md lg:max-w-4xl mx-auto px-4 py-4'>
    <div>
      <div className='w-full min-w-[17rem] md:max-w-md lg:max-w-4xl mx-auto md:px-4 md:py-4 sm:pl-1'>
        <h2 className='text-2xl font-bold mb-4 text-gray-800'>My Articles</h2>
        {/* <div className='space-y-6'> */}
        {/* Scrollable container */}
        <div
          className='overflow-y-auto max-h-[50vh] pr-2 space-y-6'
          style={{
            scrollbarWidth: "none", // Firefox
            msOverflowStyle: "none", // IE 10+
          }}
        >
          {myArticles.map((article) => (
            <div
              key={article._id}
              className='border border-blue-600 rounded-lg md:p-5 shadow-sm hover:shadow-md transition'
            >
              <div className='hidden md:flex justify-between items-start'>
                <h3 className='text-xl font-semibold text-indigo-700'>
                  {article.title}
                </h3>
                <span className='text-sm text-gray-400'>
                  {new Date(article.createdAt).toLocaleDateString()}
                </span>
              </div>

              <p className='text-gray-600 mt-3'>
                {article.description?.slice(0, 50)}...
              </p>

              {article.category && (
                <div className='mt-3 flex flex-wrap gap-2'>
                  <span
                    key={article.category}
                    className='bg-indigo-100 text-indigo-600 text-xs px-2 py-1 rounded-full'
                  >
                    #{article.category}
                  </span>
                  {/* {article.category.map((category) => (
                  <span
                    key={category}
                    className='bg-indigo-100 text-indigo-600 text-xs px-2 py-1 rounded-full'
                  >
                    #{category}
                  </span>
                ))} */}
                </div>
              )}

              <div className='mt-4 flex gap-4'>
                <button
                  onClick={() => handleEdit(article._id)}
                  className='text-sm bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 transition'
                  disabled
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(article._id)}
                  className='text-sm bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition'
                  disabled
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyArticles;

// import { useEffect, useState } from "react";
// import { GlobalState } from "../../context/Context";

// function MyArticles() {
//   const { blogs, authorID } = GlobalState();
//   // all current user articles
//   const [myArticles, setMyArticles] = useState([]);

//   // const currentUserArticles = blogs.find(article => article?.author?._id === authorID)
//   useEffect(() => {
//     const currentUserArticles = blogs.filter(
//       (article) => article?.author?._id === authorID
//     );
//     setMyArticles(currentUserArticles);
//   }, [authorID, blogs]);
//   console.log(myArticles);
//   // setMyArticles(prev => [...prev, currentUserArticles])
//   return <div>my article goes in here</div>;
// }

// export default MyArticles;
