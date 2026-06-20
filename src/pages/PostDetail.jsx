import { useState, useEffect } from "react";
import {
  useParams,
  useNavigate,
} from "react-router-dom";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  Heart,
  Share2,
  Pencil,
  Trash2,
  Calendar,
  User,
} from "lucide-react";

import API from "../api/api";
import Loader from "../components/Loader";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Like state
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const savedLikes =
      JSON.parse(localStorage.getItem("likes")) || [];

    setLiked(savedLikes.includes(id));
  }, [id]);


  // Fetch post
  const {
    data: post,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["post", id],
    queryFn: async () => {
      const response = await API.get(`/posts/${id}`);
      return response.data;
    },
  });


  // Delete mutation
  const deletePost = useMutation({
    mutationFn: () => API.delete(`/posts/${id}`),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });

      alert("🗑️ Blog deleted successfully!");
      navigate("/");
    },
  });


  // Handle like
  const handleLike = () => {
    let likes =
      JSON.parse(localStorage.getItem("likes")) || [];

    if (liked) {
      likes = likes.filter((item) => item !== id);
      setLiked(false);
    } else {
      likes.push(id);
      setLiked(true);
    }

    localStorage.setItem(
      "likes",
      JSON.stringify(likes)
    );
  };


  // Share blog
  const handleShare = () => {
    navigator.clipboard.writeText(
      window.location.href
    );

    alert("🔗 Blog link copied!");
  };


  // Delete blog
  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (confirmDelete) {
      deletePost.mutate();
    }
  };


  if (isLoading) {
    return <Loader />;
  }


  if (error) {
    return (
      <div className="p-6 text-red-500">
        Failed to load blog.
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

      <div className="max-w-4xl mx-auto">

        {/* Blog Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 md:p-8">


          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold mb-4 dark:text-white">
            {post.title}
          </h1>


          {/* Author & Date */}
          <div className="flex flex-col sm:flex-row gap-4 text-gray-500 dark:text-gray-300 mb-6">

            <div className="flex items-center gap-2">
              <User size={18} />
              <span>Admin Author</span>
            </div>


            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>
                {new Date().toLocaleDateString()}
              </span>
            </div>

          </div>


          {/* Blog Image */}
          <img
            src={`https://picsum.photos/900/400?random=${id}`}
            alt="Blog"
            className="rounded-xl w-full h-60 object-cover mb-6"
          />


          {/* Content */}
          <p className="text-gray-700 dark:text-gray-300 text-lg leading-8 mb-8">
            {post.body}
          </p>


          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">


            {/* Like */}
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white
              ${
                liked
                  ? "bg-red-500"
                  : "bg-pink-500 hover:bg-pink-600"
              }`}
            >
              <Heart size={18} />
              {liked ? "Liked" : "Like"}
            </button>


            {/* Share */}
            <button
              onClick={handleShare}
              className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              <Share2 size={18} />
              Share
            </button>


            {/* Edit */}
            <button
              onClick={() => navigate(`/edit/${id}`)}
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
            >
              <Pencil size={18} />
              Edit
            </button>


            {/* Delete */}
            <button
              onClick={handleDelete}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
            >
              <Trash2 size={18} />
              Delete
            </button>

          </div>


          {/* Footer */}
          <div className="mt-8 border-t dark:border-gray-700 pt-5">

            <h3 className="font-bold text-lg dark:text-white">
              About the Author
            </h3>

            <p className="text-gray-600 dark:text-gray-400 mt-2">
              A passionate developer sharing knowledge about
              React, JavaScript, Tailwind CSS, and modern web technologies.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}