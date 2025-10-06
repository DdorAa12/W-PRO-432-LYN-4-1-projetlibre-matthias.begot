import React, { useRef } from 'react';
import { motion } from 'framer-motion';

import ProjectPage from "../pages/projectPage.jsx";
import PlanPage from "./planPage.jsx";
import AvailablePage from "./availablePage.jsx";
import FAQPage from "./faqPage.jsx";

const HomePage = () => {
    const projectPageRef = useRef(null);

    const scrollToProjectPage = () => {
        projectPageRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    };

    // fais défiler vers le haut de la page lorsqu'on clique sur la flèche
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <>
            <div className="min-h-screen relative bg-black">
                <div className="absolute inset-0 overflow-hidden">
                    <div
                        className="absolute h-[134%] w-[134%] -top-[17%] -left-[17%] bg-[radial-gradient(circle_at_center,rgba(0,102,255,0.15),transparent_25%)]"/>

                    <div
                        className="absolute h-[134%] w-[134%] -top-[17%] -left-[17%] bg-[radial-gradient(circle_at_center,rgba(0,102,255,0.1),transparent_50%)]"/>

                    <div
                        className="absolute inset-0 opacity-[0.025] [background-image:url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyIiBoZWlnaHQ9IjIiPjxwYXRoIGQ9Ik0wIDhoMnYySDB6IiBmaWxsPSIjZmZmIi8+PC9zdmc+')] [background-size:2px_2px]"/>

                    <div
                        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-[0.75]"/>
                </div>

                <div className="relative text-white text-center flex flex-col justify-center items-center min-h-screen">
                    <motion.h1
                        className="text-5xl font-pirulen"
                        initial={{opacity: 0, y: -50}}
                        animate={{opacity: 1, y: 0}}
                        transition={{duration: 1}}
                    >
                        Simulation du <br/>
                        <span className="text-5xl">corps humain</span>
                    </motion.h1>

                    <motion.p
                        className="mt-8 text-xl font-roboto text-gray-400 max-w-lg mx-auto"
                        initial={{opacity: 0, y: 50}}
                        animate={{opacity: 1, y: 0}}
                        transition={{duration: 1, delay: 0.5}}
                    >
                        Découvrez l'anatomie et les fonctions du corps humain de manière interactive et immersive.
                    </motion.p>
                    <button
                        onClick={scrollToProjectPage}
                        className="mt-8 px-6 py-3 border border-gray-300 text-white bg-transparent rounded-full text-lg transition-all duration-300"
                    >
                        Explorez maintenant
                    </button>
                </div>
            </div>

            <AvailablePage/>

            {/* Correct the ref here */}
            <div ref={projectPageRef}>
                <ProjectPage/>
            </div>

            <PlanPage/>

            <FAQPage/>

            {/* Flèche pour remonter */}
            <div
                onClick={scrollToTop}
                className="fixed bottom-6 right-6 bg-transparent border-2 border-white rounded-full p-3 cursor-pointer transition-all"
            >
                <svg
                    className="w-6 h-6 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M12 19V6M5 13l7-7 7 7" />
                </svg>
            </div>
        </>
    );
};

export default HomePage;
