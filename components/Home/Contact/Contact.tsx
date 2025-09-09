import Link from "next/link";
import React from "react";
import { BiEnvelope, BiMap, BiPhone } from "react-icons/bi";
import { FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <div id="contact" className="pt-16 pb-16">
      <div className="w-[90%] md:w-[80%] lg:w-[70%] flex flex-col items-center mx-auto gap-10">
        <div className="flex flex-col items-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-200">
            Entre em contato:
          </h1>
          <div className="mt-7">
            <div className="flex items-center space-x-3 mb-4">
              <BiPhone className="w-9 h-9 text-cyan-300" />
              <p className="text-xl font-bold text-gray-400">+5583996062556</p>
            </div>

            <div className="flex items-center space-x-3 mb-4">
              <BiEnvelope className="w-9 h-9 text-cyan-300" />
              <p className="text-xl font-bold text-gray-400">
                fabianoandrelaureano@gmail.com
              </p>
            </div>

            <div className="flex items-center space-x-3 mb-4">
              <BiMap className="w-9 h-9 text-cyan-300" />
              <p className="text-xl font-bold text-gray-400">Paraíba, Brasil</p>
            </div>

            <div className="flex flex-col items-center space-x-3 mt-8">
              <div className="w-14 h-14 bg-blue-950/60 rounded-full flex items-center justify-center cursor-pointer flex-col hover:bg-blue-500 transition-all duration-300">
                <Link
                  target="_blank"
                  href={
                    "https://www.linkedin.com/in/fabiano-laureano-560324371?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3Bvjzh9oOsQEuVatK7U45QdQ%3D%3D"
                  }
                >
                  <FaLinkedin className="w-6 h-6 text-white" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
