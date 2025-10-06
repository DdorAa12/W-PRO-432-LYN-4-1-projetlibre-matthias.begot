import React from 'react';
import {
    Clock,
    BookOpen,
    Target,
    Building2,
    Laptop,
    Shield,
} from 'lucide-react';

const faqs = [
    {
        icon: <Clock className="w-5 h-5" />,
        question: "Quelle est la durée d'accès ?",
        answer:
            "L'accès est illimité tant que votre abonnement est actif. Vous pouvez étudier à votre rythme, 24h/24 et 7j/7.",
    },
    {
        icon: <BookOpen className="w-5 h-5" />,
        question: "Comment fonctionne le mode Apprentissage ?",
        answer:
            "Le mode Apprentissage vous permet de progresser à votre rythme avec des explications détaillées pour chaque question et des ressources pédagogiques adaptées.",
    },
    {
        icon: <Target className="w-5 h-5" />,
        question: "Qu'est-ce que le mode Ciblé ?",
        answer:
            "Le mode Ciblé vous permet de vous concentrer sur des domaines spécifiques de votre choix pour une préparation plus efficace et personnalisée.",
    },
    {
        icon: <Building2 className="w-5 h-5" />,
        question: "Le mode Corps de métier est-il adapté à ma spécialité ?",
        answer:
            "Oui, le mode Corps de métier propose des contenus spécifiques à chaque spécialité médicale, avec des questions et cas cliniques adaptés.",
    },
    {
        icon: <Laptop className="w-5 h-5" />,
        question: "Puis-je accéder au contenu sur différents appareils ?",
        answer:
            "Absolument ! Notre plateforme est accessible sur tous les appareils : ordinateur, tablette et smartphone, avec une synchronisation automatique de votre progression.",
    },
    {
        icon: <Shield className="w-5 h-5" />,
        question: "Comment puis-je modifier mon abonnement ?",
        answer:
            "Vous pouvez facilement modifier votre abonnement depuis votre espace personnel. Les changements prendront effet à la prochaine période de facturation.",
    },
];

const FAQCards = () => {
    return (
        <div className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-background/80 font-roboto">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16 relative">
                    <div className="relative z-10">
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-black">
                                Questions fréquentes
                            </h2>
                        </div>
                        <p className="text-muted-foreground max-w-2xl mx-auto text-gray-300 text-lg z-10">
                            Trouvez rapidement des réponses à vos questions sur notre plateforme et nos services.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden bg-card rounded-xl border border-border/50 transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px]"
                        >
                            <div className="p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-2 rounded-xl bg-primary/10 text-primary">
                                        {faq.icon}
                                    </div>
                                    <h3 className="text-lg font-semibold leading-tight">
                                        {faq.question}
                                    </h3>
                                </div>
                                <p className="text-muted-foreground leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                            <div className="absolute inset-0 ring-1 ring-inset ring-primary/10 rounded-[inherit] pointer-events-none" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FAQCards;
