import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

export default function Pagination({
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  // Create page numbers
  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  // Navigation functions
  const goToFirst = () => {
    setCurrentPage(1);
  };

  const goToPrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToLast = () => {
    setCurrentPage(totalPages);
  };


  return (
    <div className="mt-8 flex flex-col items-center gap-4">

      {/* Page Information */}
      <p className="text-sm text-gray-600 dark:text-gray-300">
        Page {currentPage} of {totalPages}
      </p>


      {/* Pagination Buttons */}
      <div className="flex items-center justify-center gap-2 flex-wrap">

        {/* First Page */}
        <button
          onClick={goToFirst}
          disabled={currentPage === 1}
          className="
            px-3 py-2 rounded-lg
            bg-gray-200 dark:bg-slate-700
            disabled:opacity-50
            hover:bg-gray-300
            dark:hover:bg-slate-600
          "
        >
          <ChevronsLeft size={18} />
        </button>


        {/* Previous */}
        <button
          onClick={goToPrevious}
          disabled={currentPage === 1}
          className="
            px-3 py-2 rounded-lg
            bg-gray-200 dark:bg-slate-700
            disabled:opacity-50
            hover:bg-gray-300
            dark:hover:bg-slate-600
          "
        >
          <ChevronLeft size={18} />
        </button>


        {/* Page Numbers */}
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`
              w-10 h-10 rounded-lg font-medium
              transition-all duration-200
              ${
                currentPage === page
                  ? "bg-blue-600 text-white shadow-md"
                  : `
                    bg-gray-200 
                    dark:bg-slate-700
                    text-gray-700 
                    dark:text-white
                    hover:bg-gray-300 
                    dark:hover:bg-slate-600
                  `
              }
            `}
          >
            {page}
          </button>
        ))}


        {/* Next */}
        <button
          onClick={goToNext}
          disabled={currentPage === totalPages}
          className="
            px-3 py-2 rounded-lg
            bg-gray-200 dark:bg-slate-700
            disabled:opacity-50
            hover:bg-gray-300
            dark:hover:bg-slate-600
          "
        >
          <ChevronRight size={18} />
        </button>


        {/* Last Page */}
        <button
          onClick={goToLast}
          disabled={currentPage === totalPages}
          className="
            px-3 py-2 rounded-lg
            bg-gray-200 dark:bg-slate-700
            disabled:opacity-50
            hover:bg-gray-300
            dark:hover:bg-slate-600
          "
        >
          <ChevronsRight size={18} />
        </button>

      </div>
    </div>
  );
}