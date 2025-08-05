const HeroSection = () => {
  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">
              Automatisez 100%
            </span>
            <br />
            <span className="text-white">de vos conversations Instagram</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            Une IA conversationnelle qui répond à tous vos DM, qualifie vos prospects et mène des conversations ultra-personnalisées. 
            <span className="text-purple-400 font-semibold"> Garantie 100% ou remboursé.</span>
          </p>

          {/* Video Section */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
              <h3 className="text-2xl font-bold mb-6 text-center text-white">
                🎥 Découvrez votre IA en action
              </h3>
              <div className="relative aspect-video bg-gray-800 rounded-xl overflow-hidden shadow-2xl">
                <iframe
                  src="https://www.youtube.com/embed/UNSffBWpL4U"
                  title="Démonstration IA conversationnelle Instagram"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <p className="text-gray-400 text-sm mt-4 text-center">
                Regardez comment notre IA transforme vos conversations Instagram
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="https://cal.com/romain-auroux-6dlf0l/ia-conversationnelle-instagram-appel-decouverte"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Réserver un appel découverte
            </a>
            <a
              href="https://youtu.be/WXwqvoWAPh4"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300"
            >
              Voir la démo
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800">
              <div className="text-3xl font-bold text-purple-400 mb-2">15+</div>
              <div className="text-gray-300">Agents IA actifs</div>
            </div>
            <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800">
              <div className="text-3xl font-bold text-purple-400 mb-2">48h</div>
              <div className="text-gray-300">Délai de développement</div>
            </div>
            <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800">
              <div className="text-3xl font-bold text-purple-400 mb-2">100%</div>
              <div className="text-gray-300">Garantie satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection 