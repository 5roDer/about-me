import { siteConfig } from '@/app/data/config'

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 pt-20"
    >
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            {siteConfig.name}
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8">
            {siteConfig.title}
          </p>
          <p className="text-lg text-gray-600 mb-12 leading-relaxed">
            {siteConfig.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#portfolio"
              className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              Посмотреть работы
            </a>
            <a
              href="#contact"
              className="px-8 py-3 bg-white text-primary-600 border-2 border-primary-600 rounded-lg hover:bg-primary-50 transition-colors font-medium"
            >
              Связаться со мной
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

