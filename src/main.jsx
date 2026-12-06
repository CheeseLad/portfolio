import "./index.css";
import Intro from "./components/layout/Intro.jsx";
import Footer from "./components/layout/Footer.jsx";
import Projects from "./components/home/Projects.jsx";
import Experience from "./components/home/Experience.jsx";
import Skills from "./components/home/Skills.jsx";
//import PhotographyGallery from "./components/photography/PhotographyGallery.jsx";
import { BrowserRouter, Route, Routes } from "react-router";
import ReactDOM from "react-dom/client";
import Error from "./components/other/Error.jsx";
import Contact from "./components/other/Contact.jsx";
import Awards from "./components/home/Awards.jsx";
import Productions from "./components/home/Productions.jsx";
//import Events from "./components/home/Events.jsx";
//import DCUSolarRacing from "./components/photography/DCUSolarRacing.jsx";
//import SingleBlog from "./components/blog/SingleBlog.jsx";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route
        path="/"
        element={
          <div>
            <Intro isProductions={false} />
            <main className="bg-gray-300">
              <Projects />
              <Experience />
              <Awards />
              <Skills />
              <Contact />
            </main>
            <Footer />
          </div>
        }
      />
      <Route
        path="/productions"
        element={
          <div>
            <Intro isProductions={true} />
            <main className="bg-gray-300">
              <Productions />
              <Contact />
            </main>
            <Footer />
          </div>
        }
      />
      {/*<Route
        path="/photography"
        element={
          <div className="bg-gray-300 min-h-screen flex flex-col">
            <Intro />
            <div className="flex-grow">
              <PhotographyGallery />
            </div>
            <Footer />
          </div>
        }
      />
      <Route
        path="/photography/dcu-solar-racing"
        element={
          <div className="bg-gray-300 min-h-screen flex flex-col">
            <Intro />
            <div className="flex-grow"></div>
            <DCUSolarRacing />
            <Footer />
          </div>
        }
      />
      <Route
        path="/events"
        element={
          <div className="bg-gray-300 min-h-screen flex flex-col">
            <Intro />
            <div className="flex-grow"></div>
            <Events />
            <Footer />
          </div>
        }
      />
       <Route
        path="/blog"
        element={
          <div className="bg-gray-300 min-h-screen flex flex-col">
            <Intro />
            <div className="flex-grow"></div>
            <SingleBlog />
            <Footer />
          </div>
        }
      />*/}
      <Route
        path="*"
        element={
          <div>
            <Intro />
            <main className="bg-gray-300">
              <Error />
            </main>
            <Footer />
          </div>
        }
      />
    </Routes>
  </BrowserRouter>
);
