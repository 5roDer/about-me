import { siteConfig } from "@/app/data/config";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            {siteConfig.about.title}
          </h2>

          {/* Краткое описание с фото */}
          <div className="flex flex-col md:flex-row gap-8 items-center mb-16">
            <div className="flex-1">
              <p className="text-lg text-gray-700 leading-relaxed">
                {siteConfig.about.text}
              </p>
            </div>
            <div className="flex-shrink-0">
              {/* Оригинальное фото */}
              <div className="relative w-64 h-64 rounded-full overflow-hidden shadow-lg bg-gradient-to-br from-primary-100 to-primary-200">
                <Image
                  src={siteConfig.about.photo}
                  alt={siteConfig.name}
                  fill
                  className="object-cover"
                  sizes="256px"
                />
              </div>
            </div>
          </div>

          {/* Компетенции */}
          <div className="mb-16">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
              Мои компетенции
            </h3>
            <div className="space-y-8">
              {siteConfig.about.skills?.map((skillGroup, idx) => (
                <div key={idx} className="bg-gray-50 rounded-lg p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">
                    {skillGroup.title}
                  </h4>
                  <div className="space-y-4">
                    {skillGroup.items.map((item, itemIdx) => (
                      <div key={itemIdx}>
                        <h5 className="font-semibold text-primary-600 mb-1">
                          {item.name}
                        </h5>
                        <p className="text-gray-700">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Услуги */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Что я могу для вас сделать
            </h3>
            <ul className="space-y-3">
              {siteConfig.about.services?.map((service, idx) => (
                <li key={idx} className="flex items-start">
                  <svg
                    className="w-6 h-6 text-primary-600 mr-3 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-lg text-gray-700">{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
