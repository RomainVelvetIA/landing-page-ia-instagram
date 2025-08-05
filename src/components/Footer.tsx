const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              Velvet IG Agent
            </h3>
            <p className="text-gray-300 mb-4 max-w-md">
              Transformez votre Instagram en machine à convertir avec notre IA conversationnelle 
              ultra-personnalisée.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://cal.com/romain-auroux-6dlf0l/ia-conversationnelle-instagram-appel-decouverte"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300"
              >
                Réserver un appel
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <a href="#benefits" className="text-gray-300 hover:text-white transition-colors">
                  Avantages
                </a>
              </li>
              <li>
                <a href="#process" className="text-gray-300 hover:text-white transition-colors">
                  Processus
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">
                  Tarifs
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors">
                  Témoignages
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="text-gray-300">
                <span className="text-purple-400 mr-2">📧</span>
                romain@velvet-ia.com
              </li>
              <li className="text-gray-300">
                <span className="text-purple-400 mr-2">📱</span>
                +33 640083249
              </li>
              <li className="text-gray-300">
                <span className="text-purple-400 mr-2">🌍</span>
                <a href="https://www.linkedin.com/in/romain-auroux-41425323a/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Velvet IG Agent. Tous droits réservés.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
              Mentions légales
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
              Politique de confidentialité
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
              CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 