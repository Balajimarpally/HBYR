import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { supabase, Design } from '../lib/supabase';
import InterestModal from '../components/InterestModal';

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [featuredDesigns, setFeaturedDesigns] = useState<Design[]>([]);

  useEffect(() => {
    loadFeaturedDesigns();
  }, []);

  const loadFeaturedDesigns = async () => {
    const { data } = await supabase
      .from('designs')
      .select('*')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(3);

    if (data) {
      setFeaturedDesigns(data);
    }
  };

  return (
    <div className="pt-20">
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-amber-50 via-white to-teal-50">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-300 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-300 rounded-full filter blur-3xl"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 mb-6 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full border border-amber-200">
            <Sparkles size={16} className="text-amber-600" />
            <span className="text-sm tracking-wider text-gray-700">Handcrafted Excellence</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 mb-6 leading-tight">
            H-BY-R
            <span className="block text-3xl md:text-4xl mt-4 text-amber-700 tracking-widest">
              the bangle atelier
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover the artistry of handmade silk bangles, where tradition meets contemporary elegance.
            Each piece is a masterpiece of craftsmanship.
          </p>

          <button
            onClick={() => setIsModalOpen(true)}
            className="group relative inline-flex items-center px-8 py-4 bg-amber-600 text-white rounded-lg font-medium text-lg hover:bg-amber-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <span>I'm Interested</span>
            <svg
              className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">
                The Art of Handcrafted Bangles
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                At H-BY-R, every bangle tells a story. Our artisans weave together premium silk threads
                with intricate patterns, creating wearable art that celebrates tradition and modernity.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Each piece is meticulously crafted by hand, ensuring that no two bangles are exactly alike.
                From the selection of silk to the final embellishment, we pour our passion into every detail.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-amber-100 to-amber-50 p-8 rounded-lg">
                  <h3 className="text-4xl font-bold text-amber-700 mb-2">100%</h3>
                  <p className="text-sm text-gray-700">Handcrafted</p>
                </div>
                <div className="bg-gradient-to-br from-teal-100 to-teal-50 p-8 rounded-lg">
                  <h3 className="text-4xl font-bold text-teal-700 mb-2">Premium</h3>
                  <p className="text-sm text-gray-700">Silk Quality</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-gradient-to-br from-rose-100 to-rose-50 p-8 rounded-lg">
                  <h3 className="text-4xl font-bold text-rose-700 mb-2">Unique</h3>
                  <p className="text-sm text-gray-700">Designs</p>
                </div>
                <div className="bg-gradient-to-br from-purple-100 to-purple-50 p-8 rounded-lg">
                  <h3 className="text-4xl font-bold text-purple-700 mb-2">Expert</h3>
                  <p className="text-sm text-gray-700">Artisans</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Featured Designs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our curated selection of handcrafted bangles, each piece a testament to artistry and elegance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredDesigns.map((design) => (
              <div
                key={design.id}
                className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={design.image_url}
                    alt={design.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">{design.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{design.description}</p>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="text-amber-600 font-medium text-sm hover:text-amber-700 transition-colors inline-flex items-center"
                  >
                    Learn More
                    <svg
                      className="ml-1 w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InterestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        sourcePage="home"
      />
    </div>
  );
}
