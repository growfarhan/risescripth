import React, { useState, useRef } from 'react';
import { Sparkles, ArrowRight, Loader2, LayoutTemplate, RotateCcw, Search, ExternalLink, Instagram } from 'lucide-react';
import { UserInput, ContentFormat, GeneratedResponse } from './types';
import { generateRiseContent } from './services/geminiService';
import RiseCard from './components/RiseCard';
import HookSelector from './components/HookSelector';
import ContentTimeline from './components/ContentTimeline';

const LANGUAGES = [
  "Aceh", "Acoli", "Afar", "Afrikaans", "Akan", "Albania", "Alur", "Amharik", "Arab", "Armenia", "Assam", "Avar", "Awadhi", "Aymara", "Azerbaijani", "Bali", "Baluchi", "Bambara", "Baoulé", "Bashkir", "Basque", "Batak Karo", "Batak Simalungun", "Batak Toba", "Belanda", "Belarusia", "Bemba", "Bengali", "Betawi", "Bhojpuri", "Bikol", "Bosnia", "Breton", "Bulgaria", "Buriat", "Burma", "Cebuano", "Ceko", "Chamorro", "Chechen", "China (Aks. Sederhana)", "China (Aks. Tradisional)", "Chuuke", "Chuvash", "Dansk", "Dari", "Dinka", "Divehi", "Dogri", "Dombe", "Dyula", "Dzongkha", "Esperanto", "Estonia", "Ewe", "Faroe", "Fiji", "Fon", "Frisia Barat", "Friuli", "Fulani", "Gaelik Skotlandia", "Galisia", "Ganda", "Georgia", "Guarani", "Gujarat", "Hakha Chin", "Hausa", "Hawaii", "Hiligaynon", "Hindi", "Hmong", "Hungaria", "Hunsrik", "Iban", "Ibrani", "Igbo", "Iloko", "Indonesia", "Inggris", "Irlandia", "Islandia", "Italia", "Jamaika Patois", "Jawa", "Jepang", "Jerman", "Jingpo", "Kalaallisut", "Kannada", "Kanton", "Kanuri", "Katalan", "Kazakh", "Khasi", "Khmer", "Kiga", "Kinyarwanda", "Kirgiz", "Kituba", "Kok Borok", "Komi", "Kongo", "Konkani", "Korea", "Korsika", "Kreol Haiti", "Krio", "Kroasia", "Kurdi", "Kurdi Sorani", "Lao", "Latgalian", "Latin", "Latvia", "Liguria", "Limburgia", "Lingala", "Lituania", "Lombard", "Luksemburg", "Luo", "Madura", "Maithili", "Makasar", "Makedonia", "Malagasi", "Malayalam", "Malta", "Mam", "Manipuri (Meitei Mayek)", "Manx", "Maori", "Marathi", "Marshall", "Marwari", "Maya Yukatek", "Meadow Mari", "Melayu", "Melayu (Arab)", "Minangkabau", "Mizo", "Mongolia", "Morisien", "Nahuatl (Huasteca Timur)", "Ndau", "Ndebele Selatan", "Nepal Bhasa (Newari)", "Nepali", "NKo", "Norwegia", "Nuer", "Nyanja", "Oriya", "Oromo", "Ositania", "Ossetia", "Pampanga", "Pangasina", "Papiamento", "Pashto", "Persia", "Polski", "Portugis", "Portugis (Portugal)", "Prancis", "Punjabi", "Punjabi (Arab)", "Q'eqchi'", "Quechua", "Romani", "Rumania", "Rundi", "Rusia", "Sakha", "Sami Utara", "Samoa", "Sango", "Sanskerta", "Santali (Latin)", "Serbia", "Seselwa Kreol Prancis", "Shan", "Shona", "Silesia", "Sindhi", "Sinhala", "Sisilia", "Slovak", "Slovenia", "Somalia", "Sotho Selatan", "Sotho Utara", "Spanyol", "Sunda", "Suomi", "Susu", "Swahili", "Swati", "Swedia", "Tagalog", "Tahiti", "Tajik", "Tamazight", "Tamazight (Tifinagh)", "Tamil", "Tatar", "Tatar Krimea", "Telugu", "Tetun", "Thai", "Tibet", "Tigrinya", "Tiv", "Tok Pisin", "Tonga", "Tsonga", "Tswana", "Tulu", "Tumbuka", "Turki", "Turkmen", "Tuvinia", "Udmurt", "Ukraina", "Urdu", "Uyghur", "Uzbek", "Venda", "Venesia", "Vietnam", "Warai", "Welsh", "Wolof", "Xhosa", "Yiddish", "Yoruba", "Yunani", "Zapotek", "Zulu"
];

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratedResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Form State
  const [input, setInput] = useState<UserInput>({
    topic: '',
    audience: '',
    format: ContentFormat.REELS,
    tone: 'Casual & Educational',
    durationOrSlides: '60 Detik',
    language: 'Indonesia'
  });

  const resultRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!process.env.API_KEY) {
      setError("Missing API Key. Please check configuration.");
      return;
    }
    
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await generateRiseContent(input);
      setResult(data);
      // Wait for render then scroll
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError("Failed to generate content. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setInput({ ...input, topic: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormatChange = (format: ContentFormat) => {
    setInput({
      ...input, 
      format,
      durationOrSlides: format === ContentFormat.REELS ? '60 Detik' : '8 Slide'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 pb-20">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-indigo-100 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Sparkles className="text-white" size={20} />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-pink-600">
              RISE Storyteller AI
            </h1>
          </div>
          <div className="text-sm text-gray-500 hidden sm:block">
            Gemini 2.5 Flash
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Intro Section */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Create your <span className="text-indigo-600">VIRAL content</span>
          </h2>
          <p className="text-lg text-gray-600">
            Generate viral-ready Reels or Carousels using the 
            <span className="font-bold text-gray-800 mx-1">R.I.S.E.</span> 
            formula (Relatable, Insightful, Shareable, Emotional).
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: INPUT */}
          <div className={`lg:col-span-4 transition-all duration-500 ${result ? 'lg:col-span-4' : 'lg:col-span-8 lg:col-start-3'}`}>
            <div className="bg-white rounded-2xl shadow-xl shadow-indigo-100/50 p-6 sm:p-8 border border-white">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    What's your topic?
                  </label>
                  <textarea
                    required
                    value={input.topic}
                    onChange={(e) => setInput({...input, topic: e.target.value})}
                    placeholder="e.g., How to overcome imposter syndrome as a junior developer..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none resize-none h-28 text-gray-900 bg-white placeholder-gray-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Target Audience
                    </label>
                    <input
                      type="text"
                      required
                      value={input.audience}
                      onChange={(e) => setInput({...input, audience: e.target.value})}
                      placeholder="e.g., Freelancers, Students"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-gray-900 bg-white placeholder-gray-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Language
                    </label>
                    <select
                      value={input.language}
                      onChange={(e) => setInput({...input, language: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none bg-white text-gray-900"
                    >
                      {LANGUAGES.map((lang) => (
                        <option key={lang} value={lang}>
                          {lang}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tone of Voice
                    </label>
                    <select
                      value={input.tone}
                      onChange={(e) => setInput({...input, tone: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none bg-white text-gray-900"
                    >
                      <option>Casual & Educational</option>
                      <option>Professional & Authoritative</option>
                      <option>Humorous & Sarcastic</option>
                      <option>Inspirational & Emotional</option>
                      <option>Urgent & High Energy</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {input.format === ContentFormat.REELS ? 'Duration' : 'Number of Slides'}
                    </label>
                    <input
                      type="text"
                      required
                      value={input.durationOrSlides}
                      onChange={(e) => setInput({...input, durationOrSlides: e.target.value})}
                      placeholder={input.format === ContentFormat.REELS ? "e.g., 60 Detik" : "e.g., 8 Slide"}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-gray-900 bg-white placeholder-gray-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Content Format
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleFormatChange(ContentFormat.REELS)}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
                        input.format === ContentFormat.REELS 
                        ? 'bg-pink-50 border-pink-500 text-pink-700' 
                        : 'bg-gray-50 border-gray-200 text-gray-500 hover:bg-gray-100'
                      }`}
                    >
                      <LayoutTemplate size={20} className={input.format === ContentFormat.REELS ? 'text-pink-600' : ''}/>
                      <span className="font-medium text-sm">Reels / TikTok</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleFormatChange(ContentFormat.CAROUSEL)}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
                        input.format === ContentFormat.CAROUSEL
                        ? 'bg-blue-50 border-blue-500 text-blue-700' 
                        : 'bg-gray-50 border-gray-200 text-gray-500 hover:bg-gray-100'
                      }`}
                    >
                      <LayoutTemplate size={20} className="rotate-90" />
                      <span className="font-medium text-sm">Carousel</span>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-semibold text-lg hover:shadow-lg hover:shadow-indigo-500/30 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" /> Researching & Creating...
                    </>
                  ) : (
                    <>
                      Generate Story <ArrowRight size={20} />
                    </>
                  )}
                </button>
                
                {error && (
                    <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 text-center">
                        {error}
                    </div>
                )}
              </form>
            </div>
          </div>

          {/* RIGHT COLUMN: RESULTS */}
          {result && (
            <div ref={resultRef} className="lg:col-span-8 space-y-8 animate-fade-in-up">
              
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Sources / Research Credibility */}
                {result.sources && result.sources.length > 0 && (
                    <div className="bg-green-50 rounded-2xl p-4 border border-green-100 flex flex-col gap-2">
                    <h3 className="text-sm font-semibold text-green-800 flex items-center gap-2">
                        <Search size={16} /> Research Sources
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {result.sources.map((source, idx) => (
                        <a 
                            key={idx} 
                            href={source.uri} 
                            target="_blank" 
                            rel="noreferrer"
                            className="text-xs bg-white text-green-700 border border-green-200 px-3 py-1 rounded-full hover:bg-green-100 transition-colors flex items-center gap-1"
                        >
                            {source.title} <ExternalLink size={10} />
                        </a>
                        ))}
                    </div>
                    </div>
                )}

                {/* Competitors List */}
                {result.competitors && result.competitors.length > 0 && (
                    <div className="bg-pink-50 rounded-2xl p-4 border border-pink-100 flex flex-col gap-2">
                    <h3 className="text-sm font-semibold text-pink-800 flex items-center gap-2">
                        <Instagram size={16} /> Similar Accounts
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {result.competitors.map((comp, idx) => (
                        <span 
                            key={idx} 
                            className="text-xs bg-white text-pink-700 border border-pink-200 px-3 py-1 rounded-full font-medium"
                        >
                            {comp}
                        </span>
                        ))}
                    </div>
                    </div>
                )}
              </div>

              {/* RISE Analysis Cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                <RiseCard type="relatable" content={result.rise_analysis.relatable} />
                <RiseCard type="insightful" content={result.rise_analysis.insightful} />
                <RiseCard type="shareable" content={result.rise_analysis.shareable} />
                <RiseCard type="emotional" content={result.rise_analysis.emotional} />
              </div>

              {/* Hooks Section */}
              <HookSelector hooks={result.hooks} />

              {/* Main Content Timeline */}
              <ContentTimeline items={result.content_plan} format={input.format} />

              {/* Footer / Caption */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                <h3 className="font-bold text-gray-800 mb-2">Suggested Caption</h3>
                <p className="text-gray-800 text-sm whitespace-pre-wrap mb-4 font-mono bg-gray-50 p-4 rounded-lg">
                  {result.suggested_caption}
                </p>
                <div className="flex flex-wrap gap-2">
                  {result.hashtags.map((tag, i) => (
                    <span key={i} className="text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-center">
                 <button onClick={reset} className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors">
                    <RotateCcw size={16} /> Create Another
                 </button>
              </div>

            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;