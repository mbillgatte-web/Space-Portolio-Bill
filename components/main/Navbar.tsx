import { Socials } from "@/constants";
import Image from "next/image";
import React from "react";

const Navbar = () => {
  return (
    <div className="w-full min-h-[76px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001417] backdrop-blur-md z-50 px-2 sm:px-10">
      <div className="w-full h-full flex flex-col sm:flex-row items-center justify-between gap-2 py-2 sm:py-0 m-auto px-[6px] sm:px-[10px]">
        <a
          href="#about-me"
          className="h-auto w-auto flex flex-row items-center"
        >
          <Image
            src="/NavLogo.png"
            alt="logo"
            width={70}
            height={70}
            className="cursor-pointer hover:animate-slowspin"
          />

          <span className="font-bold ml-[10px] hidden sm:block text-gray-300">
            Bill-Gatte
          </span>
        </a>

        <div className="w-full sm:w-[500px] flex flex-row items-center justify-between sm:mr-4">
          <div className="flex items-center justify-between w-full h-auto border border-[#7042f861] bg-[#0300145e] px-[10px] sm:px-[20px] py-[8px] sm:py-[10px] rounded-full text-gray-200 text-sm sm:text-base">
            <a href="#about-me" className="cursor-pointer">
              À propos
            </a>
            <a href="#skills" className="cursor-pointer">
              Compétences
            </a>
            <a href="#projects" className="cursor-pointer">
              Projets
            </a>
          </div>
        </div>

        <div className="flex flex-row gap-3 sm:gap-5">
          {Socials.map((social) => (
            <Image
              src={social.src}
              alt={social.name}
              key={social.name}
              width={24}
              height={24}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
