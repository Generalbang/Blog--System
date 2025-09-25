import { useState } from "react";
import FormInput from "../ui/FormInput";
import axios from "axios";
import Button from "../ui/Button";
import { useNavigate } from "react-router";

function SignUp() {
  const navigate = useNavigate();
  const [signUpData, setSignUpData] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    passwordConfirm: "",
  });
  const [showError, setShowError] = useState({ trigger: false, message: "" });

  const inputChange = (e) => {
    const { name, value } = e.target;
    setSignUpData({ ...signUpData, [name]: value });
    // setCreateBlog({ ...createBlog });
    console.log(`${name} "&&" ${value}`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log(showError);
      // console.log(signUpData.name.match(/^[a-zA-Z]{3,}( {1,2}[a-zA-Z]{3,}){0,}$/))
      // name validation
      if (signUpData.name === "") {
        return setShowError({ trigger: true, message: "Name cannot be empty" });
      }
      // else if (
      //   !signUpData.name.match(/^[a-zA-Z]{3,}( {1,2}[a-zA-Z]{3,})*$/)
      // ) {
      //   return setShowError({
      //     trigger: true,
      //     message: "Invalid input! Please enter only letters.",
      //   });
      // }
      // username validation
      if (signUpData.username.length < 8) {
        return setShowError({
          trigger: true,
          message: "username cannot be less than 8",
        });
      }
      // email validation
      if (
        !signUpData.email.match(
          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
        )
      ) {
        return setShowError({
          trigger: true,
          message: "Invalid input! Please enter a valid email address.",
        });
      }
      // password validation
      if (
        signUpData.password.length < 8 &&
        signUpData.passwordConfirm.length < 8
      ) {
        return setShowError({
          trigger: true,
          message: "password must not be shorter than 8",
        });
      } else if (signUpData.password.match(/^[a-zA-Z]+$/)) {
        return setShowError({
          trigger: true,
          message: "password must also contain numbers.",
        });
      }
      if (signUpData.password !== signUpData.passwordConfirm) {
        return setShowError({
          trigger: true,
          message: "passwords do not match",
        });
      }

      await axios.post(
        "http://127.0.0.1:8000/api/v1/user/signup/",
        // "https://newslet-backend.onrender.com/api/v1/user/signup/",
        signUpData
      );
      // console.log(response);
      // const data = response.data;
      // console.log(data);
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900 flex flex-col items-center justify-center p-8'>
      <div className='glass rounded-2xl p-8 w-full max-w-md animate-fade-in-up'>
        {/* Header */}
        <div className='text-center mb-8'>
          <div className='w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center'>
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
                d='M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z'
              />
            </svg>
          </div>
          <h2 className='text-3xl font-bold gradient-text mb-2'>
            Create Account
          </h2>
          <p className='text-gray-600 dark:text-gray-400'>
            Join us and start your journey
          </p>
        </div>

        {showError && (
          <div className='mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl'>
            <div className='flex items-center gap-3'>
              <svg
                className='w-5 h-5 text-red-500'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
                />
              </svg>
              <p className='text-red-700 dark:text-red-300 text-sm font-medium'>
                {showError.message}
              </p>
              <button
                onClick={() => setShowError(false)}
                className='ml-auto text-red-500 hover:text-red-700'
              >
                <svg
                  className='w-4 h-4'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M6 18L18 6M6 6l12 12'
                  />
                </svg>
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className='space-y-6'>
          <FormInput
            label={"Full Name"}
            name={"name"}
            type={"text"}
            value={signUpData.name}
            onChange={inputChange}
            placeholder='Enter your full name'
            required
          />
          <FormInput
            label={"Email Address"}
            name={"email"}
            type={"email"}
            value={signUpData.email}
            onChange={inputChange}
            placeholder='Enter your email'
            required
          />
          <FormInput
            label={"Username"}
            name={"username"}
            type={"text"}
            value={signUpData.username}
            onChange={inputChange}
            placeholder='Choose a username'
            required
          />
          <FormInput
            label={"Password"}
            name={"password"}
            type={"password"}
            value={signUpData.password}
            onChange={inputChange}
            placeholder='Create a password'
            required
          />
          <FormInput
            label={"Confirm Password"}
            name={"passwordConfirm"}
            type={"password"}
            value={signUpData.passwordConfirm}
            onChange={inputChange}
            placeholder='Confirm your password'
            required
          />

          <Button
            name={"Create Account"}
            variant='primary'
            size='lg'
            handleSubmit={handleSubmit}
            className='w-full'
          />
        </form>

        <div className='mt-8 text-center'>
          <p className='text-gray-600 dark:text-gray-400'>
            Already have an account?{" "}
            <button
              className='text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold transition-colors duration-200'
              onClick={() => navigate("/login")}
            >
              Sign in here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
