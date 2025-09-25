import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Navbar from "./components/navigation/Navbar";
import AddBlog from "./components/features/AddBlog";
import BlogDetails from "./pages/BlogDetails";
import Dashboard from "./pages/dashboard/Dashboard";
import DashboardHome from "./pages/dashboard/DashboardHome";
import Login from "./components/form/Login";
import SignUp from "./components/form/SignUp";
import ProtectedRoute from "./components/ProtectedRoute";
import Collaborate from "./pages/Collaborate";
import MyArticles from "./pages/dashboard/MyArticles";
import ComingSoon from "./pages/dashboard/ComingSoon";
import NotFound from "./pages/NotFound";
import Categories from "./pages/Categories";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      {/* <div className='mb-[64px]'></div> */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/article/:id' element={<BlogDetails />} />
        <Route
          path='/create'
          element={
            <ProtectedRoute>
              <AddBlog />
            </ProtectedRoute>
          }
        />
        <Route
          path='/dashboard'
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index exact element={<DashboardHome />} />
          <Route path='my-article' element={<MyArticles />} />
          <Route path='billing' element={<ComingSoon />} />
          <Route path='my-ratings' element={<ComingSoon />} />
          <Route path='friends' element={<ComingSoon />} />
        </Route>
        {/* <Route path='/about' element={<AddBlog />} /> */}
        <Route path='/login' element={<Login />} />
        <Route path='/sign-up' element={<SignUp />} />
        <Route path='/collaborate' element={<Collaborate />} />
        <Route path='/categories' element={<Categories />} />
        <Route path='/about' element={<About />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
