const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Alexandre M.",
      role: "Coach Crypto",
      content: "Mon IA gère maintenant 100% de mes DM. Je passe de 3h par jour à 10 minutes pour vérifier les prospects qualifiés. ROI incroyable !",
      avatar: ""
    },
    {
      name: "Sarah L.",
      role: "Infopreneur",
      content: "L'implémentation a été ultra-simple. En 48h, mon agent était opérationnel et répondait déjà mieux que moi aux questions fréquentes.",
      avatar: ""
    },
    {
      name: "Marc D.",
      role: "Coach Sportif",
      content: "Mes prospects sont mieux qualifiés et je convertis 3x plus. L'IA comprend parfaitement mon style et ma méthode.",
      avatar: ""
    }
  ]

  const stats = [
    { number: "15+", label: "Agents IA actifs" },
    { number: "100%", label: "Taux de satisfaction" },
    { number: "48h", label: "Délai moyen" },
    { number: "3x", label: "Plus de prospects" }
  ]

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Ils ont transformé leur Instagram
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Découvrez comment nos clients ont automatisé leurs conversations et multiplié leurs résultats.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gray-900/50 rounded-xl p-6 text-center border border-gray-800"
            >
              <div className="text-3xl font-bold text-purple-400 mb-2">{stat.number}</div>
              <div className="text-gray-300 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-900/50 rounded-2xl p-8 border border-gray-800 hover:border-purple-500 transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">{testimonial.avatar}</div>
                <div>
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-purple-400 text-sm">{testimonial.role}</div>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed italic">
                &ldquo;{testimonial.content}&rdquo;
              </p>
            </div>
          ))}
        </div>


      </div>
    </section>
  )
}

export default TestimonialsSection 