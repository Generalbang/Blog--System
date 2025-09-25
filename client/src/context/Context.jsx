import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

const BlogContext = createContext(null);
// const token =
//   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3YjAzNzYwZmZlNzczNzg5N2UzZTQ2NCIsImlhdCI6MTczOTYwNTU2MSwiZXhwIjoxNzQ3MzgxNTYxfQ.NN-GMObAqG53-ARJPukGuDa4ztsO7SzQZGs1pFyk-es";

// eslint-disable-next-line react/prop-types
function BlogProvider({ children }) {
  // authstate for protected routes
  const [authState, setAuthState] = useState({
    isAuthenticated: false,
    user: {},
  });

  const handleLogin = (user) => {
    setAuthState({ isAuthenticated: true, user: user });
  };

  // auth token and also setting the
  const [authToken, setAuthToken] = useState("");
  // const [loading, setLoading] = useState(true);

  // const storeToken = () => {
  //   setAuthToken();
  // };

  // creators id
  const [authorID, setAuthorId] = useState("");

  // logging in credentials

  // creating a new blog post/article
  const [createBlog, setCreateBlog] = useState({
    title: "",
    description: "",
    thumbnail: "",
    category: "",
    author: "",
  });

  // storing all blog posts from the backend into state on the frontend
  const [blogs, setBlogs] = useState([]);

  // fetching all blogs
  const fetchBlog = async () => {
    // storeToken();
    const response = await axios.get("http://127.0.0.1:8000/api/v1/blog/");
    const data = response.data.data.docs;
    setBlogs(data);
    console.log(data);
    console.log(authorID);
  };

  // fetching all blogs
  // const fetchComment = async () => {
  //   const response = await axios.get("http://127.0.0.1:8000/api/v1/blog/");
  //   const data = response.data.data.docs;
  //   setBlogs(data);
  //   console.log(data);
  // };

  // const token = localStorage.getItem("token");
  useEffect(() => {
    // setLoading(true);
    // if (token) {
    //   setAuthToken(token);
    // }

    // setLoading(false);
    fetchBlog();
  }, []);
  return (
    <BlogContext.Provider
      value={{
        authState,
        setAuthState,
        handleLogin,
        blogs,
        createBlog,
        setCreateBlog,
        fetchBlog,
        authToken,
        setAuthToken,
        authorID,
        setAuthorId,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
}

function GlobalState() {
  const context = useContext(BlogContext);
  if (context === undefined) throw new Error("wrong placement accessing");
  return context;
}

export { BlogProvider, GlobalState };
