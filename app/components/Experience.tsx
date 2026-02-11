import Image from "next/image";
import Link from "next/link";

interface ExperienceCard {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const experienceCards: ExperienceCard[] = [
  {
    id: 1,
    title: "Online Quiz — HTML, CSS, JavaScript, Google Gemini API",
    description: "interactive web-based quiz app generating dynamic questions by difficulty level. Integrated Gemini API for personalized quizzes.",
    icon: "/cards/card-1.png",
  },
  {
    id: 2,
    title: "AI Chatbot — MERN Stack, Google Gemini API",
    description: "chatbot accepting text and images as input and generating context-aware responses through the Gemini  API.",
    icon: "/cards/card-2.png",
  },
  {
    id: 3,
    title: "ECC (Every Calorie Counts) —AI-Powered ",
    description: "A personalized fitness and diet planning web application providing customized routines and meal plans based on user profiles.",
    icon: "/cards/card-3.png"
   },
  {
    id: 4,
    title: "Image Segmentation using Transformers",
    description: "A transformer-based image segmentation approach that leverages self-attention to model long-range dependencies in images. It produces precise pixel-level segmentation maps suitable for complex visual scenes.",
    icon: "/cards/card-4.png",
  },
];

export default function Experience(): React.JSX.Element {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-12 text-center">
          Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experienceCards.map((card) => (
            <div
              key={card.id}
              className="bg-gradient-to-r from-slate-950 via-purple-950 to-slate-950  backdrop-blur-sm rounded-xl p-6 border-t-3 border-purple-700 hover:shadow-2xl hover:shadow-purple-900 flex items-center gap-4"
            >
              <div className="mb-4 ">
                <Image
                  src={card.icon}
                  alt={card.title}
                  width={160}
                  height={160}
                  className="object-contain"
                />
              </div>
              <div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {card.title}
              </h3>
              <p className="text-white/70 text-sm mb-4">
                {card.description}
              </p>
             
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

