export default function Projects(): React.JSX.Element {
  return (
    <section
      id="training"
      className="relative py-24 px-4 sm:px-6 bg-gradient-[#090513] "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 flex justify-center pointer-events-none">
        <div className="h-[400px] w-[400px] sm:h-[500px] sm:w-[500px] rounded-full bg-purple-600/20 blur-3xl" />
      </div>

      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center mb-14">
          <h2
            className="
              text-3xl sm:text-4xl md:text-5xl lg:text-6xl
              font-bold
              bg-gradient-to-r from-purple-400 to-pink-500
              bg-clip-text text-transparent
              leading-tight
            "
          >
            Training & Experience
          </h2>

          <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-400 max-w-3xl mx-auto">
            Practical learning through internships, structured training, and
            international exposure
          </p>
        </div>

        {/* Cards */}
        <div className="space-y-8">
          {/* Card */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 sm:p-8 shadow-lg">
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-white">
              Web Development Intern
            </h3>
            <p className="text-purple-400 mt-1 text-sm sm:text-base">
              Internshala • June 2024 – August 2024
            </p>
            <p className="mt-4 text-gray-300 text-sm sm:text-base leading-relaxed">
              Completed a 45-day hands-on internship focused on building
              responsive and user-friendly web applications. Gained practical
              experience in HTML, CSS, JavaScript, deployment workflows, and
              real-world project development with emphasis on performance
              optimization and clean UI design.
            </p>
          </div>
           <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-8 shadow-lg">
            <h3 className="text-xl md:text-2xl font-semibold text-white">
              Data Structures & Algorithms Training
            </h3>
            <p className="text-purple-400 mt-1">
              GeeksforGeeks • June 2025 – July 2025
            </p>
            <p className="mt-4 text-gray-300 leading-relaxed">
              Undertook structured training in Data Structures and Algorithms, solving
              multiple coding challenges to strengthen problem-solving abilities.
              Developed a solid foundation in arrays, linked lists, stacks, queues,
              trees, and fundamental algorithms, improving logical thinking and coding efficiency.
            </p>
          </div>
           <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-8 shadow-lg">
            <h3 className="text-xl md:text-2xl font-semibold text-white">
              Summer Training Program
            </h3>
            <p className="text-purple-400 mt-1">
              Asian Institute of Technology, Thailand • August 2025
            </p>
            <p className="mt-4 text-gray-300 leading-relaxed">
              Participated in an international summer training program with hands-on
              exposure to emerging technologies and real-world case studies.
              Collaborated with international peers, enhancing teamwork,
              cross-cultural communication, and understanding of global technology trends.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
