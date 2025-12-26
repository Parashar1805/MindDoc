import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen w-screen overflow-x-hidden flex flex-col font-sans bg-white text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-14 py-5 shadow-sm bg-white w-full">
        <div className="flex items-center space-x-1">
          <h1 className="font-extrabold text-2xl text-gray-800">MindDoc</h1>
        </div>
        <ul className="flex space-x-3 md:space-x-5 text-gray-600 font-medium">
          <li className="hover:text-indigo-600 cursor-pointer"><Link to='/'>Home</Link></li>
          <li className="hover:text-indigo-600 cursor-pointer"><Link to='/about'>About</Link></li>
          <li className="hover:text-indigo-600 cursor-pointer"><Link to = '/faq'>FAQs</Link></li>
          <li className="hover:text-indigo-600 cursor-pointer"><Link to = 'contact'>Contact</Link></li>
          <li className="hover:text-indigo-600 cursor-pointer"><Link to='/login'>Login</Link></li>
        </ul>
      </nav>

      {/* Main Section */}
      <main className="flex flex-col-reverse md:flex-row items-center justify-between px-5 md:px-20 py-10 gap-5 mx-auto max-w-[90rem] w-full box-border ">
        {/* Left Content */}
        <div className="max-w-md space-y-10 text-center md:text-left flex-shrink-3">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            MIND DOC
          </h2>
          <p className="text-gray-600">
            An effective platform for the prediction of seizures in the human
            brain based on machine learning.
          </p>

          <div className="flex justify-center md:justify-start space-x-4">
            <button className="px-6 py-2 border border-gray-400 text-gray-700 rounded-full hover:bg-gray-100 transition">
              <Link to = "/researchPaper"> View Paper </Link>
            </button>
            <Link to='/signup'><button className="px-6 py-2 bg-green-500 text-gray-700 rounded-full hover:bg-green-600 transition">
              Register
            </button>
            </Link>
          </div>
        </div>

        {/* Right Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center items-center flex-shrink-0"
        >
          <div className="bg-indigo-100 p-8 md:p-10 rounded-2xl shadow-md flex items-center justify-center overflow-hidden">
            <img
              src="../public/Doctor.png"
              alt="Doctor Illustration"
              className="w-56 sm:w-64 md:w-72 lg:w-80 object-contain"
            />
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default HomePage;
