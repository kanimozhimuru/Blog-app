import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";


export default function App() {

  return (
    <div className="app-background
        min-h-screen
        text-black
        dark:text-white
        transition-all
        duration-500">

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/post/:id"
          element={<PostDetail />}
        />

        <Route
          path="/create"
          element={<CreatePost />}
        />

        <Route
          path="/edit/:id"
          element={<EditPost />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

      </Routes>

    </div>
  );
}