const BenefitsSection = () => {
  const benefits = [
    {
      icon: "💬",
      title: "Réponses automatiques 24/7",
      description: "Votre IA répond instantanément à tous les DM entrants, même la nuit et les weekends."
    },
    {
      icon: "🎯",
      title: "Qualification intelligente",
      description: "L'IA analyse et qualifie automatiquement vos prospects selon vos critères personnalisés."
    },
    {
      icon: "🚀",
      title: "Redirection intelligente",
      description: "Dirige automatiquement vers votre calendrier, Telegram ou autres réseaux sociaux."
    },
    {
      icon: "💎",
      title: "Conversations ultra-personnalisées",
      description: "Chaque réponse est adaptée au style de votre marque et à l'historique du prospect."
    },
    {
      icon: "📱",
      title: "Gestion des commentaires",
      description: "Répond automatiquement aux commentaires sous vos posts de façon personnalisée."
    },
    {
      icon: "⚡",
      title: "Implémentation en 48h",
      description: "Votre agent IA est opérationnel en moins de 48h après validation du projet."
    }
  ]

  const targetAudience = [
    "Infopreneurs",
    "Coachs & Consultants",
    "Agences marketing",
    "Business locaux",
    "Micro-influenceurs",
    "Coachs sportifs"
  ]

  return (
    <section id="benefits" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Pourquoi choisir notre IA ?
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Une solution complète qui transforme votre Instagram en machine à convertir, 
            sans effort de votre part.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gray-900/50 rounded-2xl p-8 border border-gray-800 hover:border-purple-500 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold mb-4 text-white">{benefit.title}</h3>
              <p className="text-gray-300 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Target Audience */}
        <div className="text-center">
          <h3 className="text-3xl font-bold mb-8 text-white">
            Parfait pour :
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {targetAudience.map((audience, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-xl p-4 text-center"
              >
                <span className="text-white font-medium">{audience}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Guarantee Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4 text-white">
              🛡️ Notre garantie
            </h3>
            <p className="text-xl text-gray-300 mb-6">
              Si votre IA ne gère pas 100% de vos conversations dès le premier mois, 
              nous vous l&apos;offrons jusqu&apos;à ce que ce soit le cas.
            </p>

          </div>
        </div>
      </div>
    </section>
  )
}

export default BenefitsSection 