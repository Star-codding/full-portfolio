"use client";
import { ScrollProgressBar } from "./scroll-progress-bar";
import { useEffect, useState, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Code2,
  Palette,
  MapPin,
  PopcornIcon,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Alert, AlertTitle } from "@/components/ui/alert";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function Home() {
  const [activeTab, setActiveTab] = useState("all");
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 100,
      easing: "ease-in-out",
      once: false,
    });

    // Handle scroll to update active section
    const handleScroll = () => {
      const sections = ["home", "about", "services", "portfolio", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const smoothScrollTo = (elementId) => {
    setActiveSection(elementId);
    const element = document.getElementById(elementId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "contact", label: "Contact" },
  ];

  const projects = [
    {
      id: 1,
      title: "E-commerce Monsta Store",
      category: "development",
      image: "monsta.png",
      description: "A E Commerce store with product pages, cart, checkout .",
      tech: ["Next.js", "Tailwind CSS", "Redux"],
      link: "https://next-monsta-website.vercel.app/",
    },
    {
      id: 2,
      title: "Movie App",
      category: "development",
      image: "movie.png",
      description: "A Nice Movie App Made In React Using TMDB Api ",
      tech: ["React", "Tailwind CSS"],
      link: "https://movie-star01.vercel.app/",
    },
    {
      id: 3,
      title: "Blinkit Clone",
      category: "development",
      image: "/blinkit.png",
      description:
        "A Blink iT Clone Made In React Using Free Api And Context API",
      tech: ["React", "Tailwind CSS", "Context API"],
      link: "https://react-binkit-project.vercel.app/",
    },
    {
      id: 4,
      title: "Spotify Ui Clone",
      category: "development",
      image: "/spotify.png",
      description: "A Nice Movie App Made In React Using TMDB Api ",
      tech: ["React", "Tailwind CSS"],
      link: "https://spotify-project-chi.vercel.app/",
    },
    {
      id: 5,
      title: "Admin Panel FullStack",
      category: "development",
      image: "/admin.png",
      description: "A Full Stack Project Admin Panel",
      tech: ["React", "Tailwind CSS"],
      link: "https://admin-panel-ten-ruby.vercel.app/dashboard",
    },
    {
      id: 6,
      title: "DevNotesHub",
      category: "development",
      image: "/devnote.png",
      description: "Your Ultimate Developer Notes & Resources",
      tech: ["Next.js", "Tailwind CSS", "Redux"],
      link: "https://devnoteshub-next.vercel.app/",
    },
    {
      id: 7,
      title: "MyBell Website",
      category: "development",
      image: "/mybell.png",
      description: "Smart Website for Modern Users",
      tech: ["Next.js", "Tailwind CSS", "Context API"],
      link: "https://mybell-website-nextjs.vercel.app/",
    }
  ];

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  // alert work
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [alertOpen, setAlertOpen] = useState({
    open: false,
    type: "success",
    message: "",
  });

  // email send work
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      name: e.target.name.value,
      email: e.target.email.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
    };

    if (
      data.name == "" ||
      data.email == "" ||
      data.subject == "" ||
      data.message == ""
    ) {
      setOpen(true);
      return;
    } else {
      setOpen(false);
      setLoading(true);
      await axios
        .post("/api/send", data)
        .then((response) => {
          console.log(response);
          if (response.data.success) {
            setAlertOpen({
              open: true,
              type: response.data.success,
              message: response.data.message,
            });
            setTimeout(() => {
              setAlertOpen({
                open: false,
                type: response.data.success,
                message: response.data.message,
              });
            }, 3000);
            // router.push("/");
            // router.refresh();
            e.target.reset();
          }
        })
        .catch((error) => {
          console.error("Error sending email:", error);
          setAlertOpen({
            open: true,
            type: "error",
            message: "Email failed to send",
          });
          setTimeout(() => {
            setAlertOpen({
              open: false,
              type: "error",
              message: "Email failed to send",
            });
          }, 3000);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  };

  return (
    <>
      {/* succes alert */}
      <div
        className={`fixed inset-0 bottom-4 z-50 ${alertOpen.open ? "block" : "hidden"
          }`}
      >
        <Alert
          variant={alertOpen.type === "success" ? "success" : "destructive"}
          className="flex fixed bottom-4 items-center gap-3 bg-gradient-to-r from-purple-400/30 via-gray-800/60 to-blue-500/30 backdrop-blur-xl border border-white/20 text-white rounded-xl shadow-lg p-4"
        >
          <PopcornIcon className="w-6 h-6 text-purple-300 drop-shadow-md" />
          <AlertTitle className="text-sm font-semibold tracking-wide">
            {alertOpen.message}
          </AlertTitle>
        </Alert>
      </div>

      {/* alert */}
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent className="bg-gradient-to-br from-purple-600/20 via-gray-900/20 to-slate-500/20 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl text-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-lg font-semibold text-white drop-shadow-md">
              Please fill all fields
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm text-white/80">
              Please fill all fields to send your message.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex justify-end gap-2">
            <AlertDialogAction className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-white font-medium border border-white/20 shadow-sm">
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* loading */}
      <div
        className={`fixed bg-black/50 inset-0 z-50 ${loading ? "block" : "hidden"
          }`}
      >
        <div className="flex items-center justify-center h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
        </div>
      </div>

      <ScrollProgressBar />

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-gray-900">Jitendra</span>
            </div>
            <nav className="hidden md:flex space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => smoothScrollTo(item.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeSection === item.id
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="flex items-center space-x-4">
              <a
                href="https://www.linkedin.com/in/jitendra-prajapat-5089041b1/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors p-2 rounded-full hover:bg-gray-100"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/Star-codding"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 transition-colors p-2 rounded-full hover:bg-gray-100"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <button
                onClick={() => smoothScrollTo("contact")}
                className="hidden md:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                Let's Talk
              </button>
              <button className="md:hidden p-2 text-gray-600 hover:text-gray-900">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>
      <div className="min-h-screen bg-gray-50 overflow-hidden">
        {/* Hero Section */}
        <section
          id="home"
          className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50 pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32"
        >
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDQwIDQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIiBwYXR0ZXJuVHJhbnNmb3JtPSJyb3RhdGUoNDUpIHNjYWxlKDAuNzApIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48cGF0aCBkPSJNMCAwaDQwdjQwSDB6IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI3BhdHRlcm4pIi8+PC9zdmc+')] opacity-20"></div>
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left">
                <div
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 mb-6"
                  data-aos="fade-up"
                >
                  <span className="flex h-2 w-2 bg-blue-600 rounded-full mr-2"></span>
                  Available for work
                </div>
                <h1
                  className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  Hi, I'm{" "}
                  <span className="text-blue-600">Jitendra Prajapat</span>
                </h1>
                <h2
                  className="text-xl sm:text-2xl text-gray-600 mb-8"
                  data-aos="fade-up"
                  data-aos-delay="150"
                >& UI/UX Enthusiast
                </h2>
                <p
                  className="text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  I build exceptional digital experiences that are fast,
                  accessible, and visually appealing. Let's turn your ideas into
                  reality through clean and efficient code.
                </p>
                <div
                  className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                  data-aos="fade-up"
                  data-aos-delay="250"
                >
                  <button
                    onClick={() => smoothScrollTo("contact")}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    Get In Touch
                  </button>
                  <a
                    href="/Jitendra_Prajapat_Resume.pdf"
                    download
                    className="px-6 py-3 bg-white hover:bg-gray-50 text-gray-800 font-medium rounded-lg border border-gray-200 shadow hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200 text-center flex items-center justify-center"
                  >
                    Download CV
                  </a>
                  <button
                    onClick={() => smoothScrollTo("portfolio")}
                    className="px-6 py-3 bg-transparent hover:bg-gray-100 text-gray-800 font-medium rounded-lg border border-gray-200 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    View Work
                  </button>
                </div>
                <div
                  className="mt-12 flex justify-center lg:justify-start space-x-6"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <a
                    href="https://www.linkedin.com/in/jitendra-prajapat-5089041b1/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-blue-600 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a
                    href="https://github.com/Star-codding"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-gray-900 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="w-6 h-6" />
                  </a>
                </div>
              </div>
              <div
                className="relative"
                data-aos="fade-left"
                data-aos-delay="200"
              >
                <div className="relative mx-auto max-w-xs sm:max-w-md lg:max-w-full">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                    <img
                      src="/my-image.jpg"
                      alt="Jitendra Prajapat"
                      className="w-full h-auto"
                      width="500"
                      height="600"
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden"
        >
          {/* Background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-1/2 -right-1/4 w-full h-full bg-gradient-to-r from-blue-100 to-transparent rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute -bottom-1/2 -left-1/4 w-full h-full bg-gradient-to-l from-indigo-100 to-transparent rounded-full opacity-20 blur-3xl"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16" data-aos="fade-up">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                My Skills & Expertise
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-6 rounded-full"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Combining technical expertise with creative problem-solving to
                deliver exceptional digital experiences
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              {/* Left Column - Technical Skills */}
              <div
                className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-white/20"
                data-aos="fade-right"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
                  <Code2 className="w-6 h-6 text-blue-600" />
                  Technical Skills
                </h3>

                {[
                  { name: "React & Next.js", level: 90 },
                  { name: "JavaScript (ES6+)", level: 85 },
                  { name: "Tailwind CSS", level: 88 },
                  { name: "Node.js & Express", level: 75 },
                  { name: "Redux & State Management", level: 82 },
                  { name: "RESTful APIs", level: 80 },
                  { name: "Git & GitHub", level: 85 },
                  { name: "Responsive Design", level: 90 },
                ].map((skill, index) => (
                  <div key={index} className="mb-6">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-gray-800">
                        {skill.name}
                      </span>
                      <span className="text-sm font-medium text-blue-600">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2.5 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column - Soft Skills */}
              <div
                className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-white/20"
                data-aos="fade-left"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
                  <Palette className="w-6 h-6 text-blue-600" />
                  Soft Skills
                </h3>

                {[
                  { name: "Communication", level: 95 },
                  { name: "Teamwork", level: 92 },
                  { name: "Problem-Solving", level: 90 },
                  { name: "Adaptability", level: 88 },
                  { name: "Time Management", level: 85 },
                  { name: "Leadership", level: 80 },
                  { name: "Attention to Detail", level: 90 },
                ].map((skill, index) => (
                  <div key={index} className="mb-6">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-gray-800">
                        {skill.name}
                      </span>
                      <span className="text-sm font-medium text-blue-600">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2.5 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16" data-aos="fade-up">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">My Work</h2>
              <div className="w-24 h-1 bg-blue-500 mx-auto mb-6"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                A collection of my recent projects showcasing full-stack
                development expertise
              </p>
              <div className="flex justify-center mt-8 space-x-4">
                <button
                  onClick={() => setActiveTab("all")}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                >
                  All
                </button>
                <button
                  onClick={() => setActiveTab("development")}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === "development"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                >
                  Development
                </button>
              </div>
            </div>

            <div className="px-4 py-8">
              <Swiper
                effect={"coverflow"}
                grabCursor={true}
                centeredSlides={true}
                slidesPerView={"auto"}
                coverflowEffect={{
                  rotate: 50,
                  stretch: 0,
                  depth: 100,
                  modifier: 1,
                  slideShadows: true,
                }}
                pagination={{
                  clickable: true,
                }}
                navigation={true}
                modules={[EffectCoverflow, Pagination, Navigation]}
                className="mySwiper"
              >
                {filteredProjects.map((project, index) => (
                  <SwiperSlide key={project.id} className="max-w-md">
                    <div className="bg-white rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                      <div className="relative overflow-hidden group h-64">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                          <h3 className="text-xl font-bold text-white mb-2">
                            {project.title}
                          </h3>
                          <p className="text-gray-200 mb-4 line-clamp-2">
                            {project.description}
                          </p>
                          <div className="flex space-x-3">
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors w-full text-center"
                            >
                              View Live{" "}
                              <ExternalLink className="w-4 h-4 ml-2" />
                            </a>
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-4 py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-lg text-sm font-medium transition-colors w-full text-center"
                              >
                                <Github className="w-4 h-4 mr-2" /> Code
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="py-20 bg-gray-900 text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSgzMCkiPjxyZWN0IHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPjwvc3ZnPg==')]"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16" data-aos="fade-up">
              <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
              <div className="w-24 h-1 bg-blue-500 mx-auto mb-6"></div>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Have a project in mind or want to discuss potential
                opportunities? I'd love to hear from you!
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div data-aos="fade-right" data-aos-duration="800">
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <p className="text-gray-300 mb-8">
                  Feel free to reach out to me through any of the following
                  channels. I'll get back to you as soon as possible.
                </p>

                <div className="space-y-6">
                  <div
                    className="flex items-start space-x-4 group"
                    data-aos="fade-up"
                    data-aos-delay="100"
                  >
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500 transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-300">Email Me</h4>
                      <a
                        href="mailto:jituprajapat8888@gmail.com"
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        jituprajapat8888@gmail.com
                      </a>
                    </div>
                  </div>

                  <div
                    className="flex items-start space-x-4 group"
                    data-aos="fade-up"
                    data-aos-delay="150"
                  >
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500 transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-300">Call Me</h4>
                      <a
                        href="tel:+916378643867"
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        +91 63786 43867
                      </a>
                    </div>
                  </div>

                  <div
                    className="flex items-start space-x-4 group"
                    data-aos="fade-up"
                    data-aos-delay="200"
                  >
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500 transition-colors">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-300">Location</h4>
                      <p className="text-gray-300">Jodhpur, India</p>
                    </div>
                  </div>

                  <div className="pt-4" data-aos="fade-up" data-aos-delay="250">
                    <h4 className="font-medium text-gray-300 mb-3">
                      Follow Me
                    </h4>
                    <div className="flex space-x-4">
                      <a
                        href="https://github.com/Star-codding"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                        aria-label="GitHub"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                      <a
                        href="https://www.linkedin.com/in/jitendra-prajapat-5089041b1/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="bg-gray-800 rounded-xl p-8 shadow-xl"
                data-aos="fade-left"
                data-aos-duration="800"
              >
                <h3 className="text-2xl font-bold mb-6">Send Me a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-300 mb-1"
                      >
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-300 mb-1"
                      >
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-gray-300 mb-1"
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                      placeholder="Subject"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-300 mb-1"
                    >
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                      placeholder="Your message..."
                    ></textarea>
                  </div>
                  <div>
                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
                    >
                      <span>Send Message</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">
                  Jitendra Prajapat
                </h3>
                <p className="text-sm">
                  Full Stack Developer creating exceptional digital experiences
                  with modern web technologies.
                </p>
                <div className="flex space-x-4">
                  <a
                    href="https://github.com/Star-codding"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/jitendra-prajapat-5089041b1/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                  Quick Links
                </h4>
                <ul className="space-y-2">
                  {["home", "about", "services", "portfolio", "contact"].map(
                    (item) => (
                      <li key={item}>
                        <button
                          onClick={() => smoothScrollTo(item)}
                          className="text-sm hover:text-white transition-colors capitalize"
                        >
                          {item}
                        </button>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                  Services
                </h4>
                <ul className="space-y-2">
                  {[
                    "Frontend Development",
                    "Backend Development",
                    "Mobile-First Design",
                    "Database Solutions",
                    "Cloud & DevOps",
                    "Technical Consulting",
                  ].map((service) => (
                    <li key={service}>
                      <button className="text-sm hover:text-white transition-colors">
                        {service}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                  Contact
                </h4>
                <address className="not-italic space-y-2">
                  <p className="text-sm">Jodhpur, India</p>
                  <a
                    href="mailto:your.email@example.com"
                    className="text-blue-400 hover:text-blue-300 text-sm block"
                  >
                    your.email@example.com
                  </a>
                  <a
                    href="tel:+1234567890"
                    className="text-blue-400 hover:text-blue-300 text-sm block"
                  >
                    +1 (234) 567-890
                  </a>
                </address>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm text-gray-400">
                &copy; {new Date().getFullYear()} Jitendra Prajapat. All rights
                reserved.
              </p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Cookies
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

<style jsx global>{`
  .swiper {
    width: 100%;
    padding-top: 50px;
    padding-bottom: 50px;
  }

  .swiper-slide {
    background-position: center;
    background-size: cover;
    width: 300px;
    height: 400px;
  }

  .swiper-slide img {
    display: block;
    width: 100%;
  }

  .swiper-pagination-bullet {
    background: #3b82f6 !important;
  }

  .swiper-button-next,
  .swiper-button-prev {
    color: #3b82f6 !important;
  }
`}</style>;
