"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col lg:flex-row items-center justify-center px-4 sm:px-8 lg:px-20 mt-24 sm:mt-32 lg:mt-40 w-full z-[20]"
    >
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-center lg:text-start items-center lg:items-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[13px]">
            Étudiant en Génie Logiciel • Freelance mondial
          </h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-6 mt-6 text-3xl sm:text-4xl md:text-6xl font-bold text-white max-w-[700px] w-full h-auto"
        >
          <span>
            Je crée des
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              {" "}
              solutions IA et automatisées
            </span>
            pour des projets concrets
          </span>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-base sm:text-lg text-gray-400 my-5 max-w-[650px]"
        >
          Développeur full-stack passionné par l’automatisation n8n, les agents IA,
          les APIs et les applications web modernes. J’aide les entreprises à gagner
autonomie, rapidité et qualité.
        </motion.p>
        <motion.div
          variants={slideInFromLeft(1)}
          className="flex flex-col sm:flex-row flex-wrap gap-4 w-full justify-center lg:justify-start"
        >
          <a
            href="#projects"
            className="py-3 px-5 button-primary text-center text-white cursor-pointer rounded-lg w-full sm:w-auto"
          >
            Voir mes projets
          </a>
          <a
            href="mailto:mbillgatte@gmail.com"
            className="py-3 px-5 border border-[#7042f861] text-center text-gray-200 cursor-pointer rounded-lg w-full sm:w-auto"
          >
            Me contacter
          </a>
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full h-full flex justify-center items-center mt-10 lg:mt-0"
      >
        <Image
          src="/mainIconsdark.svg"
          alt="work icons"
          height={650}
          width={650}
          className="w-full max-w-[320px] sm:max-w-[480px] h-auto"
        />
      </motion.div>
    </motion.div>
  );
};

export default HeroContent;
