import { Search, X } from "lucide-react";

export default function SearchBar({
  search,
  setSearch,
}) {
  const clearSearch = () => {
    setSearch("");
  };

  return (
    <div className="mb-6">
    

      {/* Search Container */}
      <div className="
        relative
        w-full
      ">

        {/* Search Icon */}
        <Search
          size={20}
          className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-gray-400
          "
        />

        {/* Input Field */}
        <input
          type="text"
          placeholder="Search blog posts..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="
            w-full
            pl-12
            pr-12
            py-3
            rounded-xl
            border
            shadow-sm
            outline-none
            transition-all
            duration-300
            bg-white
            text-gray-800
            dark:bg-slate-800
            dark:text-white
            dark:border-slate-700
            focus:ring-2
            focus:ring-blue-500
          "
        />

        {/* Clear Button */}
        {search && (
          <button
            onClick={clearSearch}
            className="
              absolute
              right-4
              top-1/2
              -translate-y-1/2
              text-gray-400
              hover:text-red-500
              transition
            "
          >
            <X size={18} />
          </button>
        )}

      </div>

      {/* Search Status */}
      <p className="
        mt-2
        text-sm
        text-gray-500
        dark:text-gray-400
      ">
        {search
          ? `Searching for "${search}"`
          : "Search articles by title..."
        }
      </p>

    </div>
  );
}