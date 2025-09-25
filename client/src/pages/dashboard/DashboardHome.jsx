import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GlobalState } from "../../context/Context";
import FormInput from "../../components/ui/FormInput";

function DashboardHome() {
  const navigate = useNavigate();

  const { authState, authToken } = GlobalState();
  const { user } = authState;

  const [userData, setUserData] = useState({
    name: user.name,
    email: user.email,
    photo: "",
  });

  const [userPassword, setUserPassword] = useState({
    password: "",
    passwordConfirm: "",
  });
  const userPasswordInputChange = (e) => {
    const { name, value } = e.target;
    setUserPassword({ ...userPassword, [name]: value });
  };
  const handlePasswordUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.patch(
        "http://127.0.0.1:8000/api/v1/user/update-profile/",
        userPassword,
        {
          headers: { auth_token: authToken },
        }
      );
      console.log(response);
      const data = response.data;
      console.log(data, data.data.user);
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
    }
  };

  const infoUpdateInputChange = (e) => {
    const { name, value, files } = e.target;
    setUserData({ ...userData, [name]: value });
    if (files) setUserData({ ...userData, photo: files[0] });
  };

  const handleInfoUpdateSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", userData.name);
    formData.append("email", userData.email);
    formData.append("photo", userData.photo);

    try {
      const response = await axios.patch(
        "http://127.0.0.1:8000/api/v1/user/update-profile/",
        formData,
        {
          headers: { auth_token: authToken },
        }
      );
      console.log(response);
      const data = response.data;
      console.log(data, data.data.user);
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center py-8">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center animate-float">
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold gradient-text mb-2">
          Welcome back, {user.name}!
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your account settings and preferences
        </p>
      </div>

      {/* Profile Information Card */}
      <div className="glass rounded-2xl p-8 animate-fade-in-up">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">
              Profile Information
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Update your personal details
            </p>
          </div>
        </div>

        <form onSubmit={handleInfoUpdateSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <FormInput
              label={"Name"}
              name={"name"}
              type={"text"}
              value={userData.name}
              onChange={infoUpdateInputChange}
            />
            <FormInput
              label={"Email"}
              name={"email"}
              type={"email"}
              value={userData.email}
              onChange={infoUpdateInputChange}
            />
          </div>

          {/* Profile Picture Section */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
            <div className="relative">
              <img
                className="h-20 w-20 rounded-full object-cover border-4 border-white shadow-lg"
                src={`http://localhost:8000/image/user/${user.photo}`}
                alt={`${user.name}`}
              />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-4 border-white">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            <div className="flex-1">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-1">
                Profile Picture
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Upload a new profile picture. Recommended size: 400x400px
              </p>

              <input
                type="file"
                name="photo"
                id="file-upload"
                accept="image/*"
                onChange={infoUpdateInputChange}
                className="hidden"
              />

              <label
                htmlFor="file-upload"
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 cursor-pointer shadow-md hover:shadow-lg transform hover:scale-105"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                Upload New Photo
              </label>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              onClick={handleInfoUpdateSubmit}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 hover:from-blue-600 hover:to-purple-700"
            >
              Update Profile
            </button>
          </div>
        </form>
      </div>

      {/* Password Update Card */}
      <div className="glass rounded-2xl p-8 animate-fade-in-up delay-200">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">
              Security Settings
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Update your password to keep your account secure
            </p>
          </div>
        </div>

        <form onSubmit={handlePasswordUpdateSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <FormInput
              label={"New Password"}
              name={"password"}
              type={"password"}
              value={userPassword.password}
              onChange={userPasswordInputChange}
            />
            <FormInput
              label={"Confirm New Password"}
              name={"passwordConfirm"}
              type={"password"}
              value={userPassword.passwordConfirm}
              onChange={userPasswordInputChange}
            />
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              onClick={handlePasswordUpdateSubmit}
              className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 hover:from-orange-600 hover:to-red-600"
            >
              Update Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default DashboardHome;
