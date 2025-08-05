const PricingSection = () => {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Investissement transparent
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Un prix unique pour une solution complète. Pas de surprise, pas de frais cachés.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 border border-purple-500/50 shadow-2xl">
            <div className="text-center mb-8">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-bold inline-block mb-4">
                OFFRE COMPLÈTE
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                IA Conversationnelle Instagram
              </h3>
              <p className="text-gray-300 text-lg">
                Tout inclus pour transformer votre Instagram en machine à convertir
              </p>
            </div>

            {/* Pricing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">500€</div>
                <div className="text-gray-400 mb-4">Frais d&apos;implémentation</div>
                <ul className="text-left text-gray-300 space-y-2">
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Développement sur mesure
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Tests et optimisation
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Formation complète
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Déploiement en 48h
                  </li>
                </ul>
              </div>

              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">99€</div>
                <div className="text-gray-400 mb-4">Par mois</div>
                <ul className="text-left text-gray-300 space-y-2">
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    IA opérationnelle 24/7
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Support technique illimité
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Mises à jour gratuites
                  </li>
                </ul>
              </div>
            </div>

            {/* Guarantee */}
            <div className="bg-gradient-to-r from-green-600/20 to-blue-600/20 border border-green-500/50 rounded-2xl p-6 mb-8">
              <div className="text-center">
                <h4 className="text-xl font-bold text-white mb-2">
                  🛡️ Garantie 100% satisfaction
                </h4>
                <p className="text-gray-300">
                  Si votre IA ne gère pas 100% de vos conversations dès le premier mois, 
                  nous vous l&apos;offrons jusqu&apos;à ce que ce soit le cas.
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <a
                href="https://cal.com/romain-auroux-6dlf0l/ia-conversationnelle-instagram-appel-decouverte"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-12 py-4 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-lg inline-block"
              >
                Réserver mon appel découverte
              </a>
              <p className="text-gray-400 text-sm mt-4">
                Aucun engagement • 30 minutes • Gratuit
              </p>
            </div>
          </div>
        </div>


      </div>
    </section>
  )
}

export default PricingSection 