import React from 'react';
import { FaApple, FaLinux, FaWindows } from 'react-icons/fa';

const platforms = [
    {
        name: 'macOS',
        icon: FaApple,
        description: 'Compatible avec macOS 10.15 et versions ultérieures',
    },
    {
        name: 'Linux',
        icon: FaLinux,
        description: 'Compatible avec les principales distributions Linux',
    },
    {
        name: 'Windows',
        icon: FaWindows,
        description: 'Compatible avec Windows 10 et Windows 11',
    },
];

const AvailableCards = () => {
    return (
        <div className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-background/80 font-roboto">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <p className="text-muted-foreground max-w-2xl mx-auto text-gray-400 text-lg">
                        Accédez à notre plateforme depuis n'importe quel système d'exploitation
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {platforms.map((platform, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden bg-card rounded-xl bg-gradient-to-b from-background to-background/80  transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px]"
                        >
                            <div className="p-8">
                                <div className="flex flex-col items-center text-center gap-4">
                                    <div
                                        className="p-4 rounded-full border border-[#515561] text-white flex items-center justify-center">
                                        <platform.icon className="w-12 h-12"/>
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-semibold mb-2 text-white">{platform.name}</h3>
                                        <p className="text-muted-foreground text-white">{platform.description}</p>
                                    </div>
                                </div>
                            </div>
                            <div
                                className="absolute inset-0 ring-1 ring-inset ring-[#515561] rounded-[inherit] pointer-events-none"/>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default AvailableCards;
