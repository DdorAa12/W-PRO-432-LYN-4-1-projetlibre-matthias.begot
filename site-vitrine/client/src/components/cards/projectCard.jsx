import React from 'react';
import { BookOpen, Timer, Brain } from 'lucide-react';
import PaintBrush from '../../assets/img/Brush2.png';

const ProjectCard = () => {
    const cards = [
        {
            icon: <BookOpen className="w-8 h-8 text-blue-500" />,
            title: "Apprentissage",
            description: "Apprenez à votre rythme avec notre contenu détaillé et structuré. Des ressources complètes pour une compréhension approfondie.",
            features: ["Documentation interactive", "Exercices pratiques", "Progression personnalisée"],
            gradient: "from-blue-500/20 to-blue-600/20"
        },
        {
            icon: <Brain className="w-8 h-8 text-purple-500" />,
            title: "Corps de Métier",
            description: "Visualisez les concepts complexes à travers des tutoriels vidéo professionnels et des démonstrations en temps réel.",
            features: ["Tutoriels HD", "Sous-titres multilingues", "Mode hors-ligne"],
            gradient: "from-purple-500/20 to-purple-600/20"
        },
        {
            icon: <Timer className="w-8 h-8 text-green-500" />,
            title: "Examen",
            description: "Échangez avec la communauté, participez à des sessions live et obtenez des réponses instantanées à vos questions.",
            features: ["Chat en direct", "Forums thématiques", "Sessions de mentorat"],
            gradient: "from-green-500/20 to-green-600/20"
        }
    ];

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
                <div className="lg:w-1/3 lg:sticky lg:top-8 relative mb-16">
                    <img src={PaintBrush} alt="Paint Brush" className="absolute inset-0 object-contain z-0"/>
                    <h2 className="relative text-4xl font-bold text-white mb-6 leading-tight z-10">
                        Apprenez grâce à plusieurs modes
                    </h2>
                    <p className="relative text-gray-400 text-lg z-10">
                        Choisissez la méthode d'apprentissage qui vous convient le mieux et progressez à votre rythme.
                    </p>
                </div>

                <div className="lg:w-2/3 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {cards.map((card, index) => (
                        <div
                            key={index}
                            className="relative group"
                        >
                            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                            <div className="relative bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-colors duration-300">
                                <div className="mb-4">{card.icon}</div>
                                <h3 className="text-xl font-semibold text-white mb-3">{card.title}</h3>
                                <p className="text-gray-400 mb-6 text-sm">{card.description}</p>
                                <ul className="space-y-2">
                                    {card.features.map((feature, fIndex) => (
                                        <li key={fIndex} className="text-gray-400 text-sm flex items-center">
                                            <span className="w-1.5 h-1.5 bg-white/40 rounded-full mr-2" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
