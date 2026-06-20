import { LoaderCircle } from "lucide-react";

export default function Loader({
  text = "Loading...",
}) {
  return (
    <div className="
      min-h-[60vh]
      flex 
      flex-col 
      justify-center 
      items-center
      gap-4
    ">

      {/* Spinner */}
      <div className="
        p-4
        rounded-full
        bg-blue-100
        dark:bg-slate-800
        shadow-lg
      ">

        <LoaderCircle
          size={45}
          className="
            text-blue-600
            animate-spin
          "
        />

      </div>


      {/* Loading Text */}
      <h2 className="
        text-lg
        md:text-xl
        font-semibold
        text-gray-700
        dark:text-gray-300
        animate-pulse
      ">
        {text}
      </h2>


      {/* Loading Description */}
      <p className="
        text-sm
        text-gray-500
        dark:text-gray-400
        text-center
        max-w-xs
      ">
        Please wait while we fetch the latest content for you.
      </p>

    </div>
  );
}