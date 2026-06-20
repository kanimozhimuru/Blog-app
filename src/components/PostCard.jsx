import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Heart,
  Trash2,
  Edit,
  BookOpen,
  Calendar,
  User,
} from "lucide-react";

export default function PostCard({
  post,
  onDelete,
}) {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);


  // Load liked posts from LocalStorage
  useEffect(() => {
    const likes =
      JSON.parse(localStorage.getItem("likes")) || [];

    setLiked(likes.includes(post.id));
    setLikesCount(likes.length);
  }, [post.id]);


  // Handle Like
  const handleLike = () => {
    let likes =
      JSON.parse(localStorage.getItem("likes")) || [];

    if (likes.includes(post.id)) {
      likes = likes.filter(
        (id) => id !== post.id
      );

      setLiked(false);

    } else {
      likes.push(post.id);

      setLiked(true);
    }


    localStorage.setItem(
      "likes",
      JSON.stringify(likes)
    );

    setLikesCount(likes.length);
  };


  // Delete confirmation
  const handleDelete = () => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog post?"
    );

    if (confirmDelete) {
      onDelete(post.id);
    }
  };


  return (
    <div
      className="
        bg-white 
        dark:bg-slate-800
        rounded-2xl 
        shadow-lg
        p-5
        hover:shadow-2xl
        transition
        duration-300
        flex
        flex-col
        justify-between
      "
    >

      {/* Header */}
      <div className="space-y-3">

        <div className="flex justify-between items-center">

          <span
            className="
              bg-blue-100
              text-blue-700
              px-3 py-1
              rounded-full
              text-sm
              font-medium
            "
          >
            Post #{post.id}
          </span>


          <BookOpen 
            className="text-blue-600"
            size={22}
          />

        </div>


        {/* Title */}
        <h2
          className="
            text-xl 
            font-bold
            text-gray-900
            dark:text-white
          "
        >
          {post.title}
        </h2>


        {/* Description */}
        <p
          className="
            text-gray-600
            dark:text-gray-300
          "
        >
          {post.body.slice(0, 120)}...
        </p>


        {/* Author and Date */}
        <div
          className="
            flex 
            flex-wrap 
            gap-4
            text-sm
            text-gray-500
            dark:text-gray-400
          "
        >
          <span className="flex items-center gap-1">
            <User size={15}/>
            Admin
          </span>


          <span className="flex items-center gap-1">
            <Calendar size={15}/>
            2026
          </span>

        </div>

      </div>



      {/* Action Buttons */}
      <div
        className="
          mt-6
          flex
          flex-wrap
          gap-2
        "
      >

        {/* Read */}
        <Link
          to={`/post/${post.id}`}
          className="
            flex items-center gap-2
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-4 py-2
            rounded-lg
            transition
          "
        >
          <BookOpen size={16}/>
          Read
        </Link>


        {/* Edit */}
        <Link
          to={`/edit/${post.id}`}
          className="
            flex items-center gap-2
            bg-green-600
            hover:bg-green-700
            text-white
            px-4 py-2
            rounded-lg
            transition
          "
        >
          <Edit size={16}/>
          Edit
        </Link>


        {/* Delete */}
        <button
          onClick={handleDelete}
          className="
            flex items-center gap-2
            bg-red-600
            hover:bg-red-700
            text-white
            px-4 py-2
            rounded-lg
            transition
          "
        >
          <Trash2 size={16}/>
          Delete
        </button>


        {/* Like */}
        <button
          onClick={handleLike}
          className={`
            flex items-center gap-2
            px-4 py-2
            rounded-lg
            text-white
            transition
            ${
              liked
                ? "bg-pink-600 hover:bg-pink-700"
                : "bg-gray-500 hover:bg-gray-600"
            }
          `}
        >
          <Heart size={16}/>
          {liked
            ? `Liked (${likesCount})`
            : "Like"}
        </button>

      </div>

    </div>
  );
}