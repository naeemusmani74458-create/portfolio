
import Image from "next/image";

export default function About(): React.JSX.Element {
  return (
    <section
      id="about"
      className="relative py-24 px-6 bg-gradient-[#0f0a1f] "
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 -z-10 flex justify-center">
        <div className="h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />
      </div>

      <div className="container mx-auto max-w-5xl">
        {/* Card */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-10 md:p-14 shadow-xl">
          <h1 className="text-center text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            About Me
          </h1>

          <p className="mt-8 text-center text-lg md:text-xl leading-relaxed text-gray-300">
            I am a highly motivated <span className="text-purple-400 font-medium">B.Tech Computer Science</span> student
            with strong expertise in <span className="text-white font-medium">Java, C, Python</span>, and
            full-stack web development. I have a solid foundation in
            <span className="text-white font-medium"> Data Structures, Algorithms</span>, and
            <span className="text-white font-medium"> Database Management Systems</span>.
          </p>

          <p className="mt-6 text-center text-lg md:text-xl text-gray-400">
            I am eager to transform theoretical knowledge into real-world
            applications and contribute to impactful, innovative solutions.
          </p>
        </div>
      </div>
    </section>
  );
}


