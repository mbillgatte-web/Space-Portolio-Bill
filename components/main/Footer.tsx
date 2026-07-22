import React from "react";
import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";
import { FaEnvelope, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="w-full h-full bg-transparent text-gray-200 shadow-lg p-[15px]">
      <div className="w-full flex flex-col items-center justify-center m-auto">
        <div className="w-full h-full flex flex-row items-center justify-around flex-wrap gap-8">
          <div className="min-w-[220px] h-auto flex flex-col items-start justify-start">
            <div className="font-bold text-[16px]">Contact</div>
            <a
              href="mailto:mbillgatte@gmail.com"
              className="flex flex-row items-center my-[12px] cursor-pointer"
            >
              <FaEnvelope />
              <span className="text-[15px] ml-[6px]">mbillgatte@gmail.com</span>
            </a>
            <a
              href="https://wa.me/237697199820"
              target="_blank"
              rel="noreferrer"
              className="flex flex-row items-center my-[12px] cursor-pointer"
            >
              <FaWhatsapp />
              <span className="text-[15px] ml-[6px]">+237 697 199 820</span>
            </a>
          </div>

          <div className="min-w-[220px] h-auto flex flex-col items-start justify-start">
            <div className="font-bold text-[16px]">Réseaux</div>
            <a
              href="https://github.com/mbillgatte-web"
              target="_blank"
              rel="noreferrer"
              className="flex flex-row items-center my-[12px] cursor-pointer"
            >
              <RxGithubLogo />
              <span className="text-[15px] ml-[6px]">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/bill-gatte-mbeppa-14659839a"
              target="_blank"
              rel="noreferrer"
              className="flex flex-row items-center my-[12px] cursor-pointer"
            >
              <RxLinkedinLogo />
              <span className="text-[15px] ml-[6px]">LinkedIn</span>
            </a>
          </div>

          <div className="min-w-[220px] h-auto flex flex-col items-start justify-start">
            <div className="font-bold text-[16px]">Services</div>
            <p className="text-[15px] my-[12px]">Automatisation n8n</p>
            <p className="text-[15px] my-[12px]">Agents IA & prompts</p>
            <p className="text-[15px] my-[12px]">Développement web & backend</p>
          </div>
        </div>

        <div className="mb-[20px] mt-[20px] text-[15px] text-center">
          &copy; Bill-Gatte Mbeppa 2026. Tous droits réservés.
        </div>
      </div>
    </div>
  );
};

export default Footer;