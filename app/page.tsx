import Header from "./components/Header";
import Banner from "./components/Banner";
import Experience from "./components/Experience";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import Resume from "./components/Resume"


export default function Home(): React.JSX.Element {
  return (
    <main className="min-h-screen bg-[#0f0a1f] text-white">
      <Header />
      <Banner />
      <About />
      <Projects/>
      <Experience />
      <Resume/>
      <Footer />
    </main>
  );
}
