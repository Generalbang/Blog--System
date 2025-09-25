import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import Button from "../ui/Button";
import FormInput from "../ui/FormInput";
import { GlobalState } from "../../context/Context";

function Login() {
  const { setAuthToken, handleLogin, setAuthorId, setAuthState } =
    GlobalState();
  const notLogged = () => {
    setAuthState({ isAuthenticated: false, user: {} });
    localStorage.clear();
  };
  useEffect(() => {
    notLogged();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const inputChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/v1/user/login/",
        loginData
      );
      console.log(response);
      const data = response.data;
      console.log(data, data.data.user);
      navigate("/dashboard");
      const token = data.token;
      const user = data.data.user;
      localStorage.setItem("token", token);
      // localStorage.setItem("user", JSON.stringify(user));
      handleLogin(user);
      setAuthToken(token);
      const userId = data.data.user._id;
      setAuthorId(userId);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900 flex flex-col items-center justify-center p-8'>
      <div className='glass rounded-2xl p-8 w-full max-w-md animate-fade-in-up'>
        {/* Header */}
        <div className='text-center mb-8'>
          <div className='w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center'>
            <svg
              className='w-8 h-8 text-white'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1'
              />
            </svg>
          </div>
          <h2 className='text-3xl font-bold gradient-text mb-2'>
            Welcome Back
          </h2>
          <p className='text-gray-600 dark:text-gray-400'>
            Sign in to your account
          </p>
        </div>

        <form onSubmit={handleSubmit} className='space-y-6'>
          <FormInput
            label={"Email Address"}
            name={"email"}
            type={"email"}
            value={loginData.email}
            onChange={inputChange}
            placeholder='Enter your email'
            required
          />
          <FormInput
            label={"Password"}
            name={"password"}
            type={"password"}
            value={loginData.password}
            onChange={inputChange}
            placeholder='Enter your password'
            required
          />

          <Button
            name={"Sign In"}
            variant='primary'
            size='lg'
            handleSubmit={handleSubmit}
            className='w-full'
          />
        </form>

        <div className='mt-8 text-center'>
          <p className='text-gray-600 dark:text-gray-400'>
            Don&apos;t have an account?{" "}
            <button
              className='text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold transition-colors duration-200'
              onClick={() => navigate("/sign-up")}
            >
              Create one here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
