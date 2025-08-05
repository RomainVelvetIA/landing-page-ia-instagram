const CTASection = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-black">
      <div className="max-w-4xl mx-auto text-center">
        {/* Main CTA */}
        <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/50 rounded-3xl p-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Prêt à transformer votre Instagram ?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Rejoignez les entrepreneurs qui ont déjà automatisé 100% de leurs conversations 
            et multiplié leurs résultats par 3.
          </p>

          {/* Urgency */}
          <div className="bg-red-600/20 border border-red-500/50 rounded-2xl p-6 mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">
              ⚡ Offre limitée
            </h3>
            <p className="text-gray-300">
              Nous n&apos;acceptons que 10 clients par mois
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <a
              href="https://cal.com/romain-auroux-6dlf0l/ia-conversationnelle-instagram-appel-decouverte"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-12 py-4 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Réserver mon appel découverte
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-800">
              <div className="text-2xl font-bold text-purple-400 mb-1">30 min</div>
              <div className="text-gray-300 text-sm">Appel gratuit</div>
            </div>
            <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-800">
              <div className="text-2xl font-bold text-purple-400 mb-1">Aucun engagement</div>
              <div className="text-gray-300 text-sm">Testez sans risque</div>
            </div>
            <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-800">
              <div className="text-2xl font-bold text-purple-400 mb-1">Garantie de performances</div>
              <div className="text-gray-300 text-sm">Résultats garantis</div>
            </div>
          </div>
        </div>

        {/* Final Message */}
        <div className="mt-12">
          <p className="text-gray-400 text-lg">
            Ne laissez plus vos prospects attendre. Automatisez dès aujourd&apos;hui.
          </p>
        </div>
      </div>
    </section>
  )
}

export default CTASection 