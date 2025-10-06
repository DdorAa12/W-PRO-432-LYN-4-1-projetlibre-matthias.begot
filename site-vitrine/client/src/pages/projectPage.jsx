import React from 'react';
import ProjectCard from "../components/cards/projectCard.jsx";

const ProjectPage = () => {
    return (
        <div className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden bg-black">
            {/* Background container */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Primary glow */}
                <div className="absolute h-[134%] w-[134%] -top-[17%] -left-[17%] bg-[radial-gradient(circle_at_center,rgba(0,102,255,0.15),transparent_25%)]" />

                {/* Secondary glow */}
                <div className="absolute h-[134%] w-[134%] -top-[17%] -left-[17%] bg-[radial-gradient(circle_at_center,rgba(0,102,255,0.1),transparent_50%)]" />

                {/* Noise pattern */}
                <div className="absolute inset-0 opacity-[0.025] [background-image:url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyIiBoZWlnaHQ9IjIiPjxwYXRoIGQ9Ik0wIDBoMnYySDB6IiBmaWxsPSIjZmZmIi8+PC9zdmc+')] [background-size:2px_2px]" />

                {/* Vignette overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-[0.75]" />
            </div>

            {/* Content */}
            <div className="relative z-10">
                <ProjectCard />
            </div>
        </div>
    );
};

export default ProjectPage;
