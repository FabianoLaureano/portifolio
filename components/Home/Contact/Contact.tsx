import React from "react";
import { BiEnvelope, BiMap, BiPhone } from "react-icons/bi";
import { FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="pt-16 pb-16">
      <div className="w-[90%] md:w-[80%] lg:w-[70%] flex flex-col items-center mx-auto gap-10">
        <div className="flex flex-col items-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-200">
            Titulo aaaaaaaaaaaaaaaaaaaa
          </h1>
          <p className="text-gray-400 mt-6 text-base sm:text-lg">subtitulo</p>
          <div className="mt-7">
            <div className="flex items-center space-x-3 mb-4">
              <BiPhone className="w-9 h-9 text-cyan-300" />
              <p className="text-xl font-bold text-gray-400">9797979797</p>
            </div>

            <div className="flex items-center space-x-3 mb-4">
              <BiEnvelope className="w-9 h-9 text-cyan-300" />
              <p className="text-xl font-bold text-gray-400">email@email.com</p>
            </div>

            <div className="flex items-center space-x-3 mb-4">
              <BiMap className="w-9 h-9 text-cyan-300" />
              <p className="text-xl font-bold text-gray-400">Paraíba, Brasil</p>
            </div>

            <div className="flex flex-col items-center space-x-3 mt-8">
              <div className="w-14 h-14 bg-blue-950/60 rounded-full flex items-center justify-center cursor-pointer flex-col hover:bg-blue-500 transition-all duration-300">
                <FaLinkedin className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
