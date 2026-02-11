export default function ResumeButton() {
  return (
    <div className="flex justify-center px-4 w-full mt-10">
      <a
        href="/naeemres.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="
          relative inline-flex items-center justify-center
          w-40 max-w-xs sm:max-w-none sm:w-auto
          px-6 sm:px-8 py-3 sm:py-3.5
          rounded-xl font-medium
          text-sm sm:text-base md:text-lg
          text-white
          bg-gradient-to-r from-purple-500 to-pink-500
          hover:from-purple-600 hover:to-pink-600
          transition-all duration-300
          shadow-lg shadow-purple-500/30
          hover:shadow-pink-500/40
          active:scale-95
        "
      >
        View Resume
      </a>
    </div>
  );
}
