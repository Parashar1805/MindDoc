import React from "react";
import { Link } from "react-router-dom";

const AboutUsPage: React.FC = () => {
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200 p-6">
        <div className="bg-white shadow-lg rounded-2xl p-8 max-w-3xl w-full">
          <h1 className="text-center text-4xl font-extrabold text-gray-800 mb-6">
            About Us
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            Welcome to our platform! We are passionate about building solutions
            that simplify thseizure detection task. Our mission is to empower medical science
            through innovation, reliability, and seamless design.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            MindDOC is a machine learning model which is used to detect the seizure on the Human Brain. 
            It is based on the DeepMetric model that uses CHB-MIT BONN Dataset in order to predict the surgery in case of Epilepsy.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed">
            Thank you for being part of our journey. Together, we’re shaping the
            future — one line of code at a time.
          </p>

          <div className="mt-8 text-center">
            <Link to = '/contact'>
                <button className="px-6 py-2 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition">
                    Contact Us
                </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUsPage;
