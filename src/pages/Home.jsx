import { useState } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  FileText,
  RefreshCw,
  Trash2,
} from "lucide-react";

import API from "../api/api";
import PostCard from "../components/PostCard";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";

export default function Home() {
  const queryClient = useQueryClient();

  // States
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 6;


  // Fetch posts
  const {
    data: posts = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const response = await API.get("/posts");
      return response.data;
    },
  });


  // Delete post
  const deletePost = useMutation({
    mutationFn: (id) => API.delete(`/posts/${id}`),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });

      alert("🗑️ Blog deleted successfully!");
    },

    onError: () => {
      alert("❌ Failed to delete blog");
    },
  });


  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (confirmDelete) {
      deletePost.mutate(id);
    }
  };


  // Search filter
  const filteredPosts = posts.filter((post) =>
    post.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );


  // Pagination
  const lastIndex = currentPage * postsPerPage;
  const firstIndex = lastIndex - postsPerPage;

  const currentPosts = filteredPosts.slice(
    firstIndex,
    lastIndex
  );


  if (isLoading) {
    return <Loader />;
  }


  if (error) {
    return (
      <h2 className="p-6 text-red-500">
        Something went wrong while loading blogs.
      </h2>
    );
  }


  return (
    <div className="bg-white/70
  dark:bg-black/50
  backdrop-blur-lg
  p-6
  rounded-xl
  shadow-lg">


      {/* Header */}
      <div className="flex flex-col md:flex-row 
      justify-between items-center gap-4 mb-6">

        <div>
          <h1 className="text-3xl font-bold dark:text-white">
            Blog Homepage
          </h1>

          <p className="text-gray-500 dark:text-gray-400">
            Explore the latest articles and stories.
          </p>
        </div>


        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 
          bg-blue-600 hover:bg-blue-700 
          text-white px-5 py-3 rounded-xl"
        >
          <RefreshCw size={18} />
          Refresh
        </button>

      </div>


      {/* Statistics */}
      <div className="bg-white dark:bg-slate-800 
      rounded-2xl shadow p-5 mb-6">

        <div className="flex items-center gap-3">

          <FileText
            className="text-blue-600"
            size={35}
          />

          <div>
            <h3 className="text-gray-500">
              Total Blogs
            </h3>

            <h2 className="text-3xl font-bold 
            dark:text-white">
              {filteredPosts.length}
            </h2>
          </div>

        </div>

      </div>


      {/* Search */}
      <SearchBar
        search={search}
        setSearch={setSearch}
      />


      {/* Posts */}
      {currentPosts.length > 0 ? (

        <div className="grid 
        grid-cols-1 md:grid-cols-2 
        lg:grid-cols-3 gap-6">

          {currentPosts.map((post) => (

            <div
              key={post.id}
              className="relative"
            >

              <PostCard
                post={post}
              />


              <button
                onClick={() =>
                  handleDelete(post.id)
                }

                className="absolute top-3 right-3 
                bg-red-500 hover:bg-red-600 
                text-white p-2 rounded-full"
              >

                <Trash2 size={16} />

              </button>


            </div>

          ))}

        </div>

      ) : (

        <div className="bg-white dark:bg-slate-800 
        p-10 rounded-2xl shadow text-center">

          <h2 className="text-xl font-bold 
          dark:text-white">

            No blogs found 😕
          </h2>

          <p className="text-gray-500 mt-2">
            Try searching another keyword.
          </p>

        </div>

      )}


      {/* Pagination */}
      {filteredPosts.length > postsPerPage && (

        <Pagination
          currentPage={currentPage}
          totalPages={Math.ceil(
            filteredPosts.length /
            postsPerPage
          )}
          setCurrentPage={setCurrentPage}
        />

      )}

    </div>
  );
}