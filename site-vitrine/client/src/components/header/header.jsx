import React from 'react';
import { FaBrain } from 'react-icons/fa';

const Header = () => {
    return (
        <header className="w-3/4 h-16 bg-black flex items-center px-6 rounded-lg absolute top-4 left-1/2 transform -translate-x-1/2">
            <div className="flex items-center space-x-3">
                <FaBrain className="text-white text-xl" />
                <span className="text-white text-lg font-pirulen">SCH</span>
            </div>
        </header>
    );
};

export default Header;
