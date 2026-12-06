import {
  faServer,
  faEnvelope,
  faFileLines,
  faCamera,
  faVideoCamera,
  faHouse,
  faBook,
} from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";

const Intro = ({ isProductions = false }) => {
  const trackClick = (action, details = {}) => {
    if (typeof window !== "undefined" && window.plausible) {
      window.plausible(action, { props: details });
    }
  };

  return (
    <header className="bg-gray-800 text-white py-12 text-center">
      <Link to="/">
        <img
          src="jake.webp"
          alt="Jake Farrell"
          className="rounded-full w-48 h-48 mx-auto mb-4 transform hover:scale-110 transition duration-300"
        ></img>
      </Link>
      <h1 className="text-3xl font-bold mb-2">Jake Farrell</h1>
      <div className="mb-6 px-4">
        <p className="text-lg">
          Software Development Engineer @ Workday
        </p>
        <p className="text-lg">
          Computer Science Graduate @ DCU
        </p>
        <p className="text-lg">
          Hobbyist Livestream Production Engineer
        </p>
      </div>
      <div className="flex justify-center flex-wrap">
        <Link
          to="https://github.com/CheeseLad"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="hover:text-gray-700 transform hover:scale-110 transition duration-300"
          onClick={() =>
            trackClick("Social_Click", {
              platform: "GitHub",
              location: "Intro",
            })
          }
        >
          <FontAwesomeIcon
            icon={faGithub}
            className="text-white text-3xl mr-4 mb-2"
          />
        </Link>
        <Link
          to="https://www.linkedin.com/in/jake-farrell-cs"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="hover:text-blue-700 transform hover:scale-110 transition duration-300"
          onClick={() =>
            trackClick("Social_Click", {
              platform: "LinkedIn",
              location: "Intro",
            })
          }
        >
          <FontAwesomeIcon
            icon={faLinkedin}
            className="text-white text-3xl mr-4 mb-2"
          />
        </Link>
        <Link
          to="https://www.instagram.com/jakefarrell2003"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram profile"
          className="hover:text-pink-500 transform hover:scale-110 transition duration-300"
          onClick={() =>
            trackClick("Social_Click", {
              platform: "Instagram",
              location: "Intro",
            })
          }
        >
          <FontAwesomeIcon
            icon={faInstagram}
            className="text-white text-3xl mr-4 mb-2"
          />
        </Link>
        <Link
          to="mailto:jake_farrell@outlook.com"
          aria-label="Send an email to Jake Farrell"
          className="hover:text-blue-500 transform hover:scale-110 transition duration-300"
          onClick={() =>
            trackClick("Contact_Click", { method: "Email", location: "Intro" })
          }
        >
          <FontAwesomeIcon
            icon={faEnvelope}
            className="text-white text-3xl mb-2"
          />
        </Link>
      </div>

      <nav aria-label="Primary links">
      <div className="flex flex-col md:flex-row justify-center items-center">
        <Link
          to="https://home.jakefarrell.ie"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition duration-300 mt-4 mx-1 min-w-[180px] text-center"
          onClick={() =>
            trackClick("External_Click", {
              destination: "Home_Server",
              location: "Intro",
            })
          }
        >
          <FontAwesomeIcon icon={faServer} className="mr-2" />
          Home Server Dashboard
        </Link>
        <Link
          to="/Jake_Farrell_CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition duration-300 mt-4 mx-1 min-w-[140px] text-center"
          onClick={() =>
            trackClick("CV_Download", { format: "PDF", location: "Intro" })
          }
        >
          <FontAwesomeIcon icon={faFileLines} className="mr-2" />
          Résumé / CV
        </Link>

        <Link
          to="https://docs.jakefarrell.ie"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition duration-300 mt-4 mx-1 min-w-[180px] text-center"
          onClick={() =>
            trackClick("External_Click", {
              destination: "Documentation",
              location: "Intro",
            })
          }
        >
          <FontAwesomeIcon icon={faBook} className="mr-2" />
          Servers / Project Docs
        </Link>
      </div>

      <div className="flex justify-center flex-wrap">
        {isProductions && (
        <Link
          to="/"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition duration-300 mt-4 mx-1 min-w-[140px] text-center"
          onClick={() => trackClick('Navigation_Click', { page: 'Home', location: 'Intro' })}
        >
          <FontAwesomeIcon icon={faHouse} className="mr-2" />
          Home
        </Link>
        )}
        {!isProductions && (
        <Link
          to="/productions"
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition duration-300 mt-4 mx-1 min-w-[140px] text-center"
          onClick={() => trackClick('Navigation_Click', { page: 'Photography_External', location: 'Intro' })}
        >
          <FontAwesomeIcon icon={faVideoCamera} className="mr-2" />
          Livestream Productions
        </Link>
        )}
        {/*<Link
          to="/events"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition duration-300 mt-4 mx-1 min-w-[140px] text-center"
          onClick={() => trackClick('Navigation_Click', { page: 'Events', location: 'Intro' })}
        >
          <FontAwesomeIcon icon={faCalendarDays} className="mr-2" />
          Events
        </Link>*/}

                <Link
          to="https://dcufotosoc.ie/portfolios/jake-farrell"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#43A041] hover:bg-[#368235] text-white px-4 py-2 rounded-md transition duration-300 mt-4 mx-1 min-w-[140px] text-center"
          onClick={() =>
            trackClick("Navigation_Click", {
              page: "Photography_External",
              location: "Intro",
            })
          }
        >
          <FontAwesomeIcon icon={faCamera} className="mr-2" />
          Photography
        </Link>
      </div>
      </nav>
    </header>
  );
};

export default Intro;
