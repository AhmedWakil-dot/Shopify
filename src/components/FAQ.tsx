import { useState } from 'react';
import { FAQS } from '../data';
import { ChevronDown, ChevronUp, Search, Info } from 'lucide-react';

export default function FAQ() {
  const [activeFaqId, setActiveFaqId] = useState<string | null>('faq-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Operation', 'Hardware', 'Software', 'Logistics', 'Finance'];

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setActiveFaqId(activeFaqId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#fdfcf8] border-b border-[#d1d9cf]/40 text-left relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header Text */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#4a5d4a] font-bold">FAQS & ANSWER BOOK</span>
          <h2 className="serif text-3xl sm:text-4xl font-bold text-[#1a241a] tracking-tight">
            Frequently Asked Queries
          </h2>
          <div className="w-16 h-1 bg-[#4a5d4a] mx-auto rounded-full mt-2" />
        </div>

        {/* Search and Category filters */}
        <div className="space-y-4 mb-8">
          {/* Search bar */}
          <div className="relative max-w-xl mx-auto">
            <span className="absolute left-4 top-3.5 text-[#7c9070]">
              <Search className="w-5 h-5" />
            </span>
            <input
              type="text"
              placeholder="Search specifications, shipping timelines, or licensing..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#d1d9cf] text-sm rounded-xl p-3 pl-12 text-[#1a241a] placeholder-[#7c9070] focus:outline-hidden focus:border-[#4a5d4a] focus:ring-1 focus:ring-[#4a5d4a] transition-colors"
            />
          </div>

          {/* Categories row */}
          <div className="flex flex-wrap justify-center gap-1.5 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
                  selectedCategory === cat
                    ? 'bg-[#e9edde] text-[#4a5d4a] border border-[#d1d9cf]'
                    : 'bg-white text-[#5a6b5a] hover:text-[#1a241a] hover:bg-[#f0f2ea]/50 border border-[#d1d9cf]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Collapsible Accordion Group */}
        <div className="space-y-3.5 max-w-3xl mx-auto">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = faq.id === activeFaqId;
              return (
                <div
                  key={faq.id}
                  className={`border rounded-2xl transition overflow-hidden bg-white ${
                    isOpen ? 'border-[#4a5d4a] shadow-md' : 'border-[#d1d9cf]/85'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-5 flex items-center justify-between text-left cursor-pointer focus:outline-none"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#1a241a] pr-4">{faq.question}</span>
                    <span className="bg-[#f0f2ea] p-1.5 rounded-lg text-[#4a5d4a]">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  <div
                    className={`transition-all duration-300 ${
                      isOpen ? 'max-h-[500px] opacity-100 border-t border-[#d1d9cf]' : 'max-h-0 opacity-0 pointer-events-none'
                    }`}
                  >
                    <div className="p-5 text-[#5a6b5a] text-xs sm:text-sm leading-relaxed bg-white">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 text-[#5a6b5a] space-y-2">
              <p className="text-base font-bold">No matching Q&As found</p>
              <p className="text-xs">Adjust your search keyword or fallback to another filter tab.</p>
            </div>
          )}
        </div>

        <div className="mt-12 bg-[#f0f2ea] p-4 border border-[#d1d9cf] rounded-xl max-w-xl mx-auto flex items-center gap-2.5 text-left text-xs text-[#5a6b5a]">
          <Info className="w-5 h-5 text-[#4a5d4a] shrink-0" />
          <span>
            Have a custom legal query about lease terms or territorial placements? Call our dedicated UK-based sales team at <strong className="text-[#1a241a]">0333 456 7890</strong> or use our secure request page below.
          </span>
        </div>
      </div>
    </section>
  );
}
