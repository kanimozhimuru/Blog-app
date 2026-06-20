import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Pencil,
  Save,
  RotateCcw,
  Loader2,
} from "lucide-react";

import API from "../api/api";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Form states
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // Store original data for reset
  const [originalPost, setOriginalPost] = useState({});

  // UI states
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch existing post
  useEffect(() => {
    const getPost = async () => {
      try {
        const response = await API.get(`/posts/${id}`);

        setTitle(response.data.title);
        setBody(response.data.body);
        setOriginalPost(response.data);
      } catch (error) {
        setMessage("❌ Failed to load blog details");
      } finally {
        setLoading(false);
      }
    };

    getPost();
  }, [id]);


  // Update blog
  const updatePost = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      setMessage("⚠️ Please fill all fields");
      return;
    }

    try {
      setUpdating(true);

      await API.put(`/posts/${id}`, {
        title,
        body,
      });

      setMessage("✅ Blog updated successfully!");

      setTimeout(() => {
        navigate(`/post/${id}`);
      }, 1500);

    } catch (error) {
      setMessage("❌ Failed to update blog");
    } finally {
      setUpdating(false);
    }
  };


  // Reset changes
  const resetChanges = () => {
    setTitle(originalPost.title);
    setBody(originalPost.body);
    setMessage("🔄 Changes reset");
  };


  // Loading UI
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }


  return (
    <div className="bg-white/70
  dark:bg-black/50
  backdrop-blur-lg
  p-6
  rounded-xl
  shadow-lg">

      <div className="
        max-w-3xl mx-auto 
        bg-white dark:bg-slate-800
        rounded-2xl shadow-lg 
        p-6 md:p-8
      ">

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Pencil size={32} className="text-green-600" />

          <h1 className="
            text-2xl md:text-3xl 
            font-bold 
            dark:text-white
          ">
            Edit Blog
          </h1>
        </div>


        {/* Message */}
        {message && (
          <div className="
            mb-5 
            p-3 
            rounded-lg 
            bg-green-100 
            text-green-700
          ">
            {message}
          </div>
        )}


        {/* Form */}
        <form
          onSubmit={updatePost}
          className="space-y-5"
        >

          {/* Title */}
          <div>
            <label className="font-semibold dark:text-white">
              Blog Title
            </label>

            <input
              type="text"
              value={title}
              maxLength={100}
              onChange={(e) => setTitle(e.target.value)}
              className="
                w-full mt-2 p-3
                border rounded-lg
                focus:ring-2
                focus:ring-green-500
                outline-none
                dark:bg-slate-700
                dark:text-white
              "
            />

            <p className="text-sm text-gray-500 mt-1">
              {title.length}/100 characters
            </p>
          </div>


          {/* Content */}
          <div>
            <label className="font-semibold dark:text-white">
              Blog Content
            </label>

            <textarea
              value={body}
              maxLength={1000}
              rows="8"
              onChange={(e) => setBody(e.target.value)}
              className="
                w-full mt-2 p-3
                border rounded-lg
                focus:ring-2
                focus:ring-green-500
                outline-none
                dark:bg-slate-700
                dark:text-white
              "
            />

            <p className="text-sm text-gray-500 mt-1">
              {body.length}/1000 characters
            </p>
          </div>


          {/* Buttons */}
          <div className="
            flex 
            flex-col sm:flex-row 
            gap-4
          ">

            {/* Update */}
            <button
              type="submit"
              disabled={updating}
              className="
                flex items-center justify-center gap-2
                bg-green-600 hover:bg-green-700
                text-white
                px-6 py-3
                rounded-lg
                transition
                disabled:bg-gray-400
              "
            >
              {updating ? (
                <>
                  <Loader2 className="animate-spin" size={18}/>
                  Updating...
                </>
              ) : (
                <>
                  <Save size={18}/>
                  Save Changes
                </>
              )}
            </button>


            {/* Reset */}
            <button
              type="button"
              onClick={resetChanges}
              className="
                flex items-center justify-center gap-2
                bg-gray-500 hover:bg-gray-600
                text-white
                px-6 py-3
                rounded-lg
              "
            >
              <RotateCcw size={18}/>
              Reset
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}