import { useState, useEffect } from 'react';
import { supabase, Design } from '../lib/supabase';
import InterestModal from '../components/InterestModal';

export default function DesignsPage() {
  const [designs, setDesigns] = useState<Design[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDesign, setSelectedDesign] = useState<{ id: string; title: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDesigns();
  }, []);

  const loadDesigns = async () => {
    setIsLoading(true);
    const { data } = await supabase
      .from('designs')
      .select('*')
      .order('created_at', { ascending: false });

    if (data) {
      setDesigns(data);
    }
    setIsLoading(false);
  };

  const handleInterestClick = (design: Design) => {
    setSelectedDesign({ id: design.id, title: design.title });
    setIsModalOpen(true);
  };

  return (
    <div className="pt-20">
      <section className="py-16 px-4 bg-gradient-to-br from-amber-50 via-white to-teal-50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-6">
            Our Designs
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Each bangle is a unique piece of art, handcrafted with premium silk and meticulous attention to detail.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 aspect-square rounded-lg mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {designs.map((design) => (
                <div
                  key={design.id}
                  className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                >
                  <div className="aspect-square overflow-hidden relative">
                    <img
                      src={design.image_url}
                      alt={design.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {design.is_featured && (
                      <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        Featured
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-serif font-bold text-gray-900 mb-3">
                      {design.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                      {design.description}
                    </p>
                    <button
                      onClick={() => handleInterestClick(design)}
                      className="w-full px-6 py-3 bg-amber-600 text-white rounded-lg font-medium hover:bg-amber-700 transition-all transform hover:scale-105 shadow-md hover:shadow-lg"
                    >
                      I'm Interested
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isLoading && designs.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-600 text-lg">No designs available at the moment.</p>
            </div>
          )}
        </div>
      </section>

      <InterestModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedDesign(null);
        }}
        designId={selectedDesign?.id}
        designTitle={selectedDesign?.title}
        sourcePage="designs"
      />
    </div>
  );
}
