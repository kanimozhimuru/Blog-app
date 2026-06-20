import { useState } from "react";
import {
  User,
  Mail,
  FileText,
  Lock,
  Save,
  RotateCcw,
  Camera,
} from "lucide-react";

export default function Profile() {

  // User Data
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || {
      name: "John Doe",
      email: "john@example.com",
      bio: "React Developer and Tech Blogger",
      password: "",
    }
  );

  const [message, setMessage] = useState("");


  // Handle Input
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };


  // Save Profile
  const saveProfile = () => {

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    setMessage("✅ Profile updated successfully!");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };


  // Reset Profile
  const resetProfile = () => {

    setUser({
      name: "",
      email: "",
      bio: "",
      password: "",
    });

    setMessage("🔄 Profile cleared!");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };


  return (
    <div className="bg-white/70
  dark:bg-black/50
  backdrop-blur-lg
  p-6
  rounded-xl
  shadow-lg">


      {/* Profile Container */}
      <div className="
        max-w-4xl 
        mx-auto 
        bg-white 
        dark:bg-slate-800 
        rounded-2xl 
        shadow-lg 
        p-6 md:p-8
      ">


        {/* Heading */}
        <h1 className="text-3xl font-bold mb-6 dark:text-white">
          My Profile
        </h1>


        {/* Success Message */}
        {message && (
          <div className="
            bg-green-100 
            text-green-700 
            p-3 
            rounded-lg 
            mb-5
          ">
            {message}
          </div>
        )}


        {/* Profile Image */}
        <div className="flex flex-col items-center mb-8">

          <div className="relative">

            <img
              src="https://i.pravatar.cc/150"
              alt="Profile"
              className="
                w-32 h-32 
                rounded-full 
                object-cover 
                border-4 
                border-blue-500
              "
            />

            <button
              className="
                absolute bottom-0 right-0
                bg-blue-600 
                text-white 
                p-2 
                rounded-full
              "
            >
              <Camera size={18}/>
            </button>

          </div>


          <h2 className="mt-4 text-xl font-semibold dark:text-white">
            {user.name || "Your Name"}
          </h2>

          <p className="text-gray-500">
            Blog Author
          </p>

        </div>


        {/* Statistics */}
        <div className="
          grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8
        ">

          <div className="bg-blue-500 text-white rounded-xl p-5">
            <h3>Total Posts</h3>
            <p className="text-3xl font-bold">100</p>
          </div>


          <div className="bg-pink-500 text-white rounded-xl p-5">
            <h3>Total Likes</h3>
            <p className="text-3xl font-bold">
              {
                JSON.parse(
                  localStorage.getItem("likes")
                )?.length || 0
              }
            </p>
          </div>


          <div className="bg-green-500 text-white rounded-xl p-5">
            <h3>Followers</h3>
            <p className="text-3xl font-bold">5.4K</p>
          </div>

        </div>


        {/* Form */}
        <div className="space-y-5">


          {/* Name */}
          <div>
            <label className="
              flex items-center gap-2 
              mb-2 font-semibold 
              dark:text-white
            ">
              <User size={18}/>
              Full Name
            </label>


            <input
              name="name"
              value={user.name}
              onChange={handleChange}
              className="
                w-full p-3 
                border rounded-lg 
                dark:bg-slate-700 
                dark:text-white
              "
            />

          </div>


          {/* Email */}
          <div>
            <label className="
              flex items-center gap-2 
              mb-2 font-semibold 
              dark:text-white
            ">
              <Mail size={18}/>
              Email Address
            </label>


            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              className="
                w-full p-3 
                border rounded-lg 
                dark:bg-slate-700 
                dark:text-white
              "
            />

          </div>


          {/* Bio */}
          <div>
            <label className="
              flex items-center gap-2 
              mb-2 font-semibold 
              dark:text-white
            ">
              <FileText size={18}/>
              Bio
            </label>


            <textarea
              name="bio"
              value={user.bio}
              onChange={handleChange}
              rows="4"
              className="
                w-full p-3 
                border rounded-lg 
                dark:bg-slate-700 
                dark:text-white
              "
            />

          </div>


          {/* Password */}
          <div>
            <label className="
              flex items-center gap-2 
              mb-2 font-semibold 
              dark:text-white
            ">
              <Lock size={18}/>
              Change Password
            </label>


            <input
              type="password"
              name="password"
              value={user.password}
              onChange={handleChange}
              placeholder="Enter new password"
              className="
                w-full p-3 
                border rounded-lg 
                dark:bg-slate-700 
                dark:text-white
              "
            />

          </div>


          {/* Buttons */}
          <div className="
            flex flex-col sm:flex-row 
            gap-4
          ">


            <button
              onClick={saveProfile}
              className="
                flex items-center 
                justify-center gap-2
                bg-blue-600 
                hover:bg-blue-700 
                text-white 
                px-6 py-3 
                rounded-lg
              "
            >
              <Save size={18}/>
              Save Profile
            </button>


            <button
              onClick={resetProfile}
              className="
                flex items-center 
                justify-center gap-2
                bg-gray-600 
                hover:bg-gray-700 
                text-white 
                px-6 py-3 
                rounded-lg
              "
            >
              <RotateCcw size={18}/>
              Reset
            </button>


          </div>

        </div>

      </div>

    </div>
  );
}