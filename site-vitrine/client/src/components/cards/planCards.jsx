import React from 'react';

const PlanCards = () => {
    return (
        <div>

            <div className="text-black font-roboto container space-y-12 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-x-8">
                {/* Plan Étudiant */}
                <div
                    className="bg-white/10 backdrop-blur-sm relative p-8 border border-[#515561] rounded-2xl shadow-sm flex flex-col transition-transform transform hover:scale-105 duration-300">
                    <div className="flex-1">
                        <h3 className="text-xl font-semibold">Étudiant</h3>
                        <p className="mt-4 flex items-baseline">
                            <span className="text-5xl font-extrabold tracking-tight">10€</span>
                            <span className="ml-1 text-xl font-semibold">/mois</span>
                        </p>
                        <p className="mt-6">Pour les étudiants et les curieux.</p>
                        <ul className="mt-6 space-y-6">
                            <li className="flex">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                                <span className="ml-3">Fenêtre de temps illimité</span>
                            </li>
                            <li className="flex">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                                <span className="ml-3">Accès au mode Apprentissage</span>
                            </li>
                            <li className="flex">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                                <span className="ml-3">Accès au mode Examen</span>
                            </li>
                            <li className="flex">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                                <span className="ml-3">Accès au mode Ciblé</span>
                            </li>
                            <li className="flex opacity-50">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <path d="M6 18L18 6M6 6l12 12"/>
                                </svg>
                                <span className="ml-3">Accès au mode Corps de métier</span>
                            </li>
                        </ul>
                    </div>
                    <a className="bg-black text-white mt-8 block w-full py-3 px-6 rounded-2xl text-center font-medium"
                    >
                        Continuez
                    </a>
                </div>

                {/* Plan Professionnel */}
                <div
                    className="bg-white/10 backdrop-blur-sm relative p-8 border border-[#515561] rounded-2xl shadow-sm flex flex-col transition-transform transform hover:scale-105 duration-300">
                    <div className="flex-1">
                        <h3 className="text-xl font-semibold">Professionnel</h3>
                        <p className="absolute top-0 py-1.5 px-4 bg-black text-white rounded-full text-xs font-semibold uppercase tracking-wide transform -translate-y-1/2">
                            Populaire
                        </p>
                        <p className="mt-4 flex items-baseline">
                            <span className="text-5xl font-extrabold tracking-tight">20€</span>
                            <span className="ml-1 text-xl font-semibold">/mois</span>
                        </p>
                        <p className="mt-6">Pour les professionnels du corps médical.</p>
                        <ul className="mt-6 space-y-6">
                            <li className="flex">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                                <span className="ml-3">Fenêtre de temps illimité</span>
                            </li>
                            <li className="flex">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                                <span className="ml-3">Accès au mode Apprentissage</span>
                            </li>
                            <li className="flex">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                                <span className="ml-3">Accès au mode Examen</span>
                            </li>
                            <li className="flex">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                                <span className="ml-3">Accès au mode Ciblé</span>
                            </li>
                            <li className="flex">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                                <span className="ml-3">Suivi des résultats</span>
                            </li>
                            <li className="flex">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                                <span className="ml-3">Accès au mode Corps de métier</span>
                            </li>
                        </ul>
                    </div>
                    <a className="bg-black text-white mt-8 block w-full py-3 px-6 rounded-2xl text-center font-medium"
                    >
                        Continuez
                    </a>
                </div>

                {/* Plan Institutions (modifié) */}
                <div
                    className="bg-white/10 backdrop-blur-sm relative p-8 border border-[#515561] rounded-2xl shadow-sm flex flex-col transition-transform transform hover:scale-105 duration-300">
                    <div className="flex-1">
                        <h3 className="text-xl font-semibold">Institution</h3>
                        <p className="mt-4 flex items-baseline">
                            <span className="text-5xl font-extrabold tracking-tight">30€</span>
                            <span className="ml-1 text-xl font-semibold">/mois</span>
                        </p>
                        <p className="mt-6">Pour les institutions.</p>
                        <ul className="mt-6 space-y-6">
                            <li className="flex">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                                <span className="ml-3">Fenêtre de temps illimité</span>
                            </li>
                            <li className="flex">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                                <span className="ml-3">Accès au mode Apprentisage</span>
                            </li>
                            <li className="flex">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                                <span className="ml-3">Accès au mode Corps de métier</span>
                            </li>
                            <li className="flex opacity-50">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <path d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                                <span className="ml-3">Suivi des résultats</span>
                            </li>
                            <li className="flex opacity-50">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <path d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                                <span className="ml-3">Accès au mode Examen</span>
                            </li>
                            <li className="flex opacity-50">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                     strokeLinejoin="round" className="flex-shrink-0 w-6 h-6 text-black"
                                     aria-hidden="true">
                                    <path d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                                <span className="ml-3">Accès au mode Ciblé</span>
                            </li>
                        </ul>
                    </div>
                    <a className="bg-black text-white mt-8 block w-full py-3 px-6 rounded-2xl text-center font-medium"
                       >
                        Continuez
                    </a>
                </div>

            </div>
        </div>
    );
};

export default PlanCards;
