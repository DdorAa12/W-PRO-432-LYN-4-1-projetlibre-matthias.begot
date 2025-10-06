import React from 'react';
import AvailableCards from "../components/cards/availableCards.jsx";

const ProjectPage = () => {
    return (
        <div className="bg-black font-pirulen min-h-screen flex flex-col justify-center items-center p-4">
            <div className="flex items-center mb-">
                <h1 className="text-4xl text-white font-roboto font-bold">Disponible sur...</h1>
            </div>

            <AvailableCards/>
        </div>
    );
};

export default ProjectPage;
