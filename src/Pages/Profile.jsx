import React from "react";
import { FaGithub, FaLock, FaUserCircle, FaCamera } from "react-icons/fa";
import { useSelector } from "react-redux";
import { FaLongArrowAltRight } from "react-icons/fa";

const ProfileComponent = () => {
  const user = useSelector((store) => store.userData);
  console.log(user);
  const { coverImage, firstName, lastName, headline, profileImage, skills } =
    user;

  return (
    <>
      <div className="min-h-screen py-8 px-4 space-y-2">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r h-52  relative ">
            <img
              src={coverImage}
              alt="coverImage"
              className="w-full h-full object-cover object-center"
            />

            <div className="flex items-center justify-center absolute -bottom-10 left-10">
              <img
                src={profileImage}
                alt="profileImage"
                className="object-top rounded-full w-36 h-36 object-cover border-2 border-white "
              />
            </div>
          </div>

          {/* Profile Info Section */}
          <div className="pt-12 px-6 pb-4">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-2xl font-bold flex items-center">
                  {firstName + " " + lastName}{" "}
                  <span className="ml-2 text-xl">💬</span>
                  <span className="text-gray-600 text-base font-normal ml-2">
                    He/Him
                  </span>
                </h1>
                <p className="mt-1 text-gray-800 font-medium">{headline}</p>
                <div className="mt-1 text-gray-600">
                  Hyderabad, Telangana, India ·{" "}
                  {/* <span className="text-blue-700 font-medium">Contact info</span> */}
                </div>
                <div className="mt-1 flex items-center text-blue-700 font-medium">
                  <FaGithub className="mr-1" />
                  <a
                    href="https://github.com/codesby-raviteja"
                    className="hover:underline"
                  >
                    https://github.com/codesby-raviteja
                  </a>
                </div>
              </div>
            </div>

            {/* <div className="mt-4 flex justify-between items-center">
            <div className="text-gray-600 font-medium">66 connections</div>
            <div className="flex space-x-2">
              <button className="bg-blue-700 text-white px-3 py-1 rounded-full text-sm font-medium hover:bg-blue-800">
                Open to
              </button>
              <button className="border border-gray-400 text-gray-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-gray-100">
                Add profile section
              </button>
              <button className="border border-gray-400 text-gray-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-gray-100">
                Enhance profile
              </button>
              <button className="border border-gray-400 text-gray-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-gray-100">
                Resources
              </button>
            </div>
          </div> */}
          </div>

          {/* Open to Work Section */}
          <div className="bg-blue-50 border-t border-b border-gray-200 px-6 py-4 mt-4">
            <div className="flex justify-between items-center">
              <div>
                <div className="flex items-center">
                  <span className="bg-green-700 text-white px-2 py-0.5 rounded-full text-xs font-medium mr-2">
                    Open to work
                  </span>
                  <span className="text-gray-700 font-medium">
                    React Developer, Javascript Developer, Web Devel...
                  </span>
                </div>
                <a
                  href="#"
                  className="text-blue-700 text-sm font-medium hover:underline mt-1 inline-block"
                >
                  Show details
                </a>
              </div>
            </div>
          </div>
        </div>
        {/* About Section    */}
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden p-6">
          <h4 className="text-xl font-medium mb-4">About</h4>
          <p className="text-sm text-gray-900">
            I'm a self-taught programmer passionate about building intuitive and
            scalable web applications. With strong knowledge in React, Redux,
            Tailwind CSS, and JavaScript, I specialize in crafting seamless,
            responsive user interfaces with clean and efficient code. Driven by
            curiosity and a growth mindset, I am exploring Node.js to deepen my
            backend development knowledge. I thrive on solving complex
            challenges, optimizing performance, and staying up-to-date with
            industry trends. Excited to collaborate, innovate, and build
            impactful digital solutions! Languages : JavaScript , HTML, CSS
            Libraries : ReactJS Redux-Tool-kit, React-Router-Dom, Tailwind CSS
            Tools: Git, GitHub, VsCode,
          </p>
        </div>
        {/* Experience Section   */}
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden p-6">
          <h4 className="text-xl font-medium mb-4">Experience</h4>
          <div className="flex gap-3">
            <img
              src="https://media.licdn.com/dms/image/v2/C560BAQHTvZwCx4p2Qg/company-logo_100_100/company-logo_100_100/0/1630640869849/amazon_logo?e=1756944000&v=beta&t=VZ38ba_G2PbK6Js3aaapN_GWiVFzPpbL0YGB0JglhhM"
              alt=""
              className="w-12 h-12"
            />
            <div className="flex flex-col">
              <p className="font-medium">Customer Service Specialist</p>
              <span className="text-sm">Amazon · Full-time</span>
              <span className="text-sm text-gray-600">
                Sep 2023 - Apr 2024 · 8 mos
              </span>
              <span className="text-sm text-gray-600">
                Hyderabad, Telangana, India
              </span>
            </div>
          </div>
        </div>
        {/* Education section */}
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden p-6">
          <h4 className="text-xl font-medium mb-4">Education</h4>
          <div className="flex gap-3">
            <img
              src="https://media.licdn.com/dms/image/v2/C560BAQHTvZwCx4p2Qg/company-logo_100_100/company-logo_100_100/0/1630640869849/amazon_logo?e=1756944000&v=beta&t=VZ38ba_G2PbK6Js3aaapN_GWiVFzPpbL0YGB0JglhhM"
              alt=""
              className="w-12 h-12"
            />
            <div className="flex flex-col">
              <p className="font-medium">Geethanjali College of Pharmacy</p>
              <span className="text-sm">Bachelor of Pharmacy</span>
              <span className="text-sm text-gray-600">Sep 2023 - Apr 2024</span>
            </div>
          </div>
        </div>
        {/* Skills section */}
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden p-6">
          <h4 className="text-xl font-medium mb-4">Skills</h4>
          <div className="flex flex-col max-h-25 overflow-hidden">
            {["React", "Node", "Express", "JavaScript", "MongoDB"].map(
              (skill) => {
                return (
                  <span
                    key={skill}
                    className="pt-2 pb-3 text-lg  font-medium text-gray-700 border-t border-gray-300"
                  >
                    {skill}
                  </span>
                );
              }
            )}
          </div>
          <button className="w-full font-medium pt-2 text-lg text-center flex cursor-pointer  items-center gap-2 justify-center">
            show more skills <FaLongArrowAltRight />
          </button>
        </div>
      </div>

      <footer className="max-w-4xl mx-auto  pt-6 pb-8">
        <div className="max-w-6xl mx-auto px-4">
          {/* Main footer links - 2 rows */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {/* First row */}
            <div className="space-y-1">
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                About
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Accessibility
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Talent Solutions
              </a>
            </div>

            <div className="space-y-1">
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Questions?
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Professional Community
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Policies
              </a>
            </div>

            <div className="space-y-1">
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Careers
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Marketing Solutions
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Visit our Help Center.
              </a>
            </div>

            <div className="space-y-1">
              <a
                href="#"
                className="font-semibold text-gray-700 hover:text-blue-700 hover:underline block text-sm flex items-center"
              >
                Privacy & Terms <span className="ml-1 text-xs">▼</span>
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Ad Choices
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Advertising
              </a>
            </div>
          </div>

          {/* Second row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="space-y-1">
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Manage your account and privacy
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Sales Solutions
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Mobile
              </a>
            </div>

            <div className="space-y-1">
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Small Business
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Go to your Settings.
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-700 hover:underline block text-sm"
              >
                Safety Center
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-4">
            <p className="text-xs text-gray-500">LinkedIn Corporation © 2025</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default ProfileComponent;
