import React from 'react';
import PaintBrush from '../assets/img/Brush3.png';
import PlanCards from "../components/cards/planCards.jsx";

const PlanPage = () => {
    return (
        <div className="bg-white font-pirulen h-full flex flex-col justify-center items-center p-32">
            <div className="relative mb-16">
                <img src={PaintBrush} alt="Paint Brush" className="object-contain" />

                <h1 className="absolute inset-0 text-4xl text-black font-bold font-roboto text-center flex justify-center items-center">
                    Choisissez votre plan
                </h1>
            </div>
            <PlanCards />
        </div>
    );
};

export default PlanPage;
