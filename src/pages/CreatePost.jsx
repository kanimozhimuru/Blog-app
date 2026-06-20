import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { PenSquare } from "lucide-react";
import API from "../api/api";

export default function CreatePost() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Form states
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [message, setMessage] = useState("");

  // Create post mutation
  const createPost = useMutation({
    mutationFn: (newPost) => API.post("/posts", newPost),

    onSuccess: () => {
      // Refresh posts
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });

      // Success message
      setMessage("✅ Blog published successfully!");

      // Clear form
      setTitle("");
      setBody("");

      // Redirect after 2 seconds
      setTimeout(() => {
        navigate("/");
      }, 2000);
    },

    onError: () => {
      setMessage("❌ Failed to publish blog. Try again.");
    },
  });

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim() === "" || body.trim() === "") {
      setMessage("⚠️ Please fill all fields");
      return;
    }

    createPost.mutate({
      title,
      body,
      userId: 1,
    });
  };

  return (
    <div className="bg-white/70
  dark:bg-black/50
  backdrop-blur-lg
  p-6
  rounded-xl
  shadow-lg">
      
      <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 md:p-8">

        {/* Heading */}
        <div className="flex items-center gap-3 mb-6">
          <PenSquare className="text-blue-600" size={32} />
          <h1 className="text-2xl md:text-3xl font-bold dark:text-white">
            Create New Blog
          </h1>
        </div>

        {/* Message */}
        {message && (
          <div className="mb-5 p-3 rounded-lg bg-blue-100 text-blue-700">
            {message}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Title */}
          <div>
            <label className="font-semibold dark:text-white">
              Blog Title
            </label>

            <input
              type="text"
              placeholder="Enter your blog title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              className="w-full mt-2 p-3 border rounded-lg 
              focus:ring-2 focus:ring-blue-500 outline-none 
              dark:bg-slate-700 dark:text-white"
            />

            <p className="text-sm text-gray-500 mt-1">
              {title.length}/100 characters
            </p>
          </div>


          {/* Blog Content */}
          <div>
            <label className="font-semibold dark:text-white">
              Blog Content
            </label>

            <textarea
              placeholder="Write your blog content here..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              maxLength={1000}
              rows={8}
              className="w-full mt-2 p-3 border rounded-lg 
              focus:ring-2 focus:ring-blue-500 outline-none
              dark:bg-slate-700 dark:text-white"
            />

            <p className="text-sm text-gray-500 mt-1">
              {body.length}/1000 characters
            </p>
          </div>


          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">

            <button
              type="submit"
              disabled={createPost.isPending}
              className="bg-blue-600 hover:bg-blue-700 
              text-white px-6 py-3 rounded-lg 
              transition disabled:bg-gray-400"
            >
              {createPost.isPending
                ? "Publishing..."
                : "Publish Blog"}
            </button>


            <button
              type="button"
              onClick={() => {
                setTitle("");
                setBody("");
                setMessage("");
              }}
              className="bg-gray-500 hover:bg-gray-600 
              text-white px-6 py-3 rounded-lg"
            >
              Clear
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}