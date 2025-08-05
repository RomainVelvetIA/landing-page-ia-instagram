const ProcessSection = () => {
  const steps = [
    {
      number: "01",
      title: "Appel de découverte",
      description: "Nous analysons vos besoins et définissons ensemble votre stratégie de qualification.",
      duration: "30 min",
      icon: "📞"
    },
    {
      number: "02",
      title: "Développement sur mesure",
      description: "Notre équipe développe votre agent IA personnalisé selon vos spécifications.",
      duration: "48h max",
      icon: "⚙️"
    },
    {
      number: "03",
      title: "Tests & Optimisation",
      description: "Nous testons votre IA en conditions réelles et l'optimisons pour de meilleures performances.",
      duration: "24h",
      icon: "🔧"
    },
    {
      number: "04",
      title: "Formation & Déploiement",
      description: "Vous recevez une formation complète et votre IA est déployée sur votre compte Instagram.",
      duration: "1h",
      icon: "🚀"
    }
  ]

  return (
    <section id="process" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Processus ultra-simplifié
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            De l&apos;appel de découverte à votre IA opérationnelle en moins de 72h.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-gray-900/50 rounded-2xl p-8 border border-gray-800 hover:border-purple-500 transition-all duration-300"
            >
              {/* Step Number */}
              <div className="absolute -top-4 left-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-2xl font-bold rounded-full w-12 h-12 flex items-center justify-center">
                {step.number}
              </div>

              {/* Content */}
              <div className="mt-4">
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-xl font-bold mb-4 text-white">{step.title}</h3>
                <p className="text-gray-300 mb-4 leading-relaxed">{step.description}</p>
                <div className="bg-purple-600/20 border border-purple-500/50 rounded-lg px-3 py-1 inline-block">
                  <span className="text-purple-400 font-semibold text-sm">{step.duration}</span>
                </div>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 transform -translate-y-1/2"></div>
              )}
            </div>
          ))}
        </div>

        {/* Implementation Details */}
        <div className="bg-gray-900/30 rounded-2xl p-8 border border-gray-800">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-white">
                🎯 Implémentation ultra-simplifiée
              </h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">✓</span>
                  <span>Nous créons toute la structure technique</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">✓</span>
                  <span>Vous acceptez simplement l&apos;invitation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">✓</span>
                  <span>Votre IA est opérationnelle instantanément</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">✓</span>
                  <span>Aucune configuration technique requise</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-6 text-white">
                🚀 Ce que vous obtenez
              </h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">🎁</span>
                  <span>Agent IA Instagram personnalisé</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">🎁</span>
                  <span>Agent de planification de stories Instagram</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">🎁</span>
                  <span>Formation complète d&apos;utilisation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">🎁</span>
                  <span>Support technique illimité</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://cal.com/romain-auroux-6dlf0l/ia-conversationnelle-instagram-appel-decouverte"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg inline-block"
          >
            Commencer maintenant
          </a>
        </div>
      </div>
    </section>
  )
}

export default ProcessSection 