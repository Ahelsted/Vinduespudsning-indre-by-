/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Phone, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Star, 
  ArrowRight, 
  Menu, 
  X,
  Home,
  Building2,
  CalendarCheck,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const phoneNumber = "20 89 51 81";
  const phoneLink = "tel:+4520895181";

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-200">
              <ShieldCheck className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-blue-900">Dansk <span className="text-blue-600">Vinduespudsning</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('services')} className="text-sm font-medium hover:text-blue-600 transition-colors">Ydelser</button>
            <button onClick={() => scrollToSection('usp')} className="text-sm font-medium hover:text-blue-600 transition-colors">Hvorfor os?</button>
            <button onClick={() => scrollToSection('how-it-works')} className="text-sm font-medium hover:text-blue-600 transition-colors">Sådan virker det</button>
            <button onClick={() => scrollToSection('contact')} className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-md shadow-blue-100 flex items-center gap-2">
              <Phone size={16} /> {phoneNumber}
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-slate-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              <button onClick={() => scrollToSection('services')} className="text-xl font-semibold">Ydelser</button>
              <button onClick={() => scrollToSection('usp')} className="text-xl font-semibold">Hvorfor os?</button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-xl font-semibold">Sådan virker det</button>
              <a href={phoneLink} className="bg-blue-600 text-white py-4 rounded-xl text-lg font-bold flex items-center justify-center gap-3 shadow-xl shadow-blue-100">
                <Phone /> Ring nu: {phoneNumber}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-blue-50/50 rounded-l-[100px] hidden lg:block" />
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold mb-6"
            >
              <MapPin size={14} /> Din lokale vinduespudser i Indre By
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight"
            >
              Professionel vinduespudsning i <span className="text-blue-600">Indre By</span> – skinnende resultater hver gang
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed"
            >
              Vi sørger for krystalklare ruder til private boligejere og erhverv i København K. Hurtig service, faste aftaler og priser, der er til at forstå.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-2 group"
              >
                Få et gratis tilbud <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href={phoneLink}
                className="bg-white border-2 border-slate-200 text-slate-900 px-8 py-4 rounded-xl text-lg font-bold hover:border-blue-600 hover:text-blue-600 transition-all flex items-center justify-center gap-2"
              >
                <Phone className="text-blue-600" /> Ring nu: {phoneNumber}
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-12 flex items-center gap-6"
            >
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="Kunde" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex text-yellow-400 mb-0.5">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-slate-500 font-medium">Over 500+ tilfredse kunder i København K</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problems & Solution */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-slate-900">Træt af beskidte vinduer og upålidelige aftaler?</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                    <X size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Beskidte vinduer ødelægger udsigten</h3>
                    <p className="text-slate-600">Støv, trafikfilm og regnstriber samler sig hurtigt i Indre By og gør dit hjem eller butik trist at se på.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Manglende tid i hverdagen</h3>
                    <p className="text-slate-600">Vinduespudsning er tidskrævende og besværligt. Brug din tid på det, der betyder noget for dig i stedet.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                    <CalendarCheck size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Ustabile vinduespudsere</h3>
                    <p className="text-slate-600">Mange oplever pudsere, der ikke dukker op som aftalt. Det skaber frustration og spildt ventetid.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100">
              <div className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-bold mb-6">Løsningen er her</div>
              <h2 className="text-3xl font-bold mb-6 text-slate-900">Dansk Vinduespudsning – Din garanti for kvalitet</h2>
              <p className="text-slate-600 mb-8 text-lg">Vi har specialiseret os i at levere en service, der er lige så klar som dine vinduer efter vores besøg.</p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 font-medium text-slate-800">
                  <CheckCircle2 className="text-green-500" /> 100% Pålidelig – Vi kommer altid som aftalt
                </li>
                <li className="flex items-center gap-3 font-medium text-slate-800">
                  <CheckCircle2 className="text-green-500" /> Grundig rengøring – Vi tager også rammerne
                </li>
                <li className="flex items-center gap-3 font-medium text-slate-800">
                  <CheckCircle2 className="text-green-500" /> Fleksible løsninger – Tilpasset dit behov
                </li>
              </ul>
              <button onClick={() => scrollToSection('contact')} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all">
                Book din første pudsning nu
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Vores Ydelser</h2>
            <p className="text-slate-600 text-lg">Vi tilbyder professionel vinduespudsning i København K til alle typer behov. Uanset om du er privat eller erhverv, har vi den rette løsning.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Private */}
            <div className="group bg-white p-8 rounded-3xl border border-slate-200 hover:border-blue-600 hover:shadow-2xl hover:shadow-blue-100 transition-all duration-300">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Home size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Privat Vinduespudsning</h3>
              <p className="text-slate-600 mb-6">Få skinnende rene vinduer i din lejlighed eller villa. Vi passer på dit hjem og leverer et fejlfrit resultat hver gang.</p>
              <ul className="space-y-3 mb-8 text-sm font-medium text-slate-700">
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-blue-600" /> Indvendig & udvendig pudsning</li>
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-blue-600" /> Aftørring af karme og rammer</li>
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-blue-600" /> Forsigtig omgang med dit inventar</li>
              </ul>
              <a href={phoneLink} className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                Ring {phoneNumber} for tilbud <ArrowRight size={18} />
              </a>
            </div>

            {/* Business */}
            <div className="group bg-white p-8 rounded-3xl border border-slate-200 hover:border-blue-600 hover:shadow-2xl hover:shadow-blue-100 transition-all duration-300">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Building2 size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Erhvervspudsning</h3>
              <p className="text-slate-600 mb-6">Førstehåndsindtrykket betyder alt. Vi holder din butik, café eller kontor præsentabel med rene ruder.</p>
              <ul className="space-y-3 mb-8 text-sm font-medium text-slate-700">
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-blue-600" /> Butiksfacader & udstillingsvinduer</li>
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-blue-600" /> Kontorbygninger i alle størrelser</li>
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-blue-600" /> Fleksible tider (før åbningstid)</li>
              </ul>
              <a href={phoneLink} className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                Ring {phoneNumber} for tilbud <ArrowRight size={18} />
              </a>
            </div>

            {/* Subscription */}
            <div className="group bg-blue-600 p-8 rounded-3xl text-white shadow-2xl shadow-blue-200 transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-white/20 text-white rounded-2xl flex items-center justify-center mb-6">
                <CalendarCheck size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Abonnementsordning</h3>
              <p className="text-blue-100 mb-6">Glem alt om beskidte vinduer. Med en fast aftale kommer vi automatisk i faste intervaller, der passer dig.</p>
              <ul className="space-y-3 mb-8 text-sm font-medium text-blue-50">
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-blue-200" /> Fast lav pris hver gang</li>
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-blue-200" /> Ingen bindingsperiode</li>
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-blue-200" /> Vi husker det for dig</li>
              </ul>
              <button onClick={() => scrollToSection('contact')} className="w-full bg-white text-blue-600 py-3 rounded-xl font-bold hover:bg-blue-50 transition-all">
                Hør mere om abonnement
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* USPs */}
      <section id="usp" className="py-20 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-400 rounded-full blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Hvorfor vælge Dansk Vinduespudsning?</h2>
            <p className="text-slate-400 text-lg">Vi er ikke bare endnu en vinduespudser – vi er din lokale partner i København K.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-600/20 text-blue-400 rounded-full flex items-center justify-center mb-6 border border-blue-500/30">
                <MapPin size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Lokalkendskab til Indre By</h3>
              <p className="text-slate-400">Vi kender hver en krog af København K og forstår de særlige udfordringer med trafikstøv og byliv.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-600/20 text-blue-400 rounded-full flex items-center justify-center mb-6 border border-blue-500/30">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Stabil service (møder til tiden)</h3>
              <p className="text-slate-400">En aftale er en aftale. Vi respekterer din tid og dukker altid op som lovet.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-600/20 text-blue-400 rounded-full flex items-center justify-center mb-6 border border-blue-500/30">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Høj kvalitet & Garanti</h3>
              <p className="text-slate-400">Vi forlader ikke opgaven, før du er 100% tilfreds. Vi pudser med stolthed og grundighed.</p>
            </div>
          </div>
          
          <div className="mt-20 p-8 bg-blue-600 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Klar til at se verden gennem rene ruder?</h3>
              <p className="text-blue-100">Kontakt os i dag og få et uforpligtende tilbud på 5 minutter.</p>
            </div>
            <a href={phoneLink} className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-xl hover:bg-blue-50 transition-all shadow-xl">
              Ring nu: {phoneNumber}
            </a>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Det siger vores kunder</h2>
            <p className="text-slate-600">Tillid er fundamentet i vores forretning. Her er hvad naboerne i København K siger.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-3xl relative">
              <div className="flex text-yellow-400 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-700 italic mb-6">"Altid fantastisk service! De kommer som aftalt, og mine vinduer har aldrig været så rene. Det gør en kæmpe forskel i min lejlighed i Store Kongensgade."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-300 overflow-hidden">
                  <img src="https://picsum.photos/seed/k1/100/100" alt="Kunde" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="font-bold text-sm">Mette S.</p>
                  <p className="text-xs text-slate-500">Privatkunde, København K</p>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl relative">
              <div className="flex text-yellow-400 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-700 italic mb-6">"Vi bruger Dansk Vinduespudsning til vores café. De er hurtige, effektive og meget professionelle. Kan varmt anbefales til andre erhvervsdrivende."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-300 overflow-hidden">
                  <img src="https://picsum.photos/seed/k2/100/100" alt="Kunde" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="font-bold text-sm">Thomas L.</p>
                  <p className="text-xs text-slate-500">Caféejer, Indre By</p>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl relative">
              <div className="flex text-yellow-400 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-700 italic mb-6">"Deres abonnementsordning er genial. Jeg skal aldrig tænke på mine vinduer mere, de bliver bare pudset hver måned til en rigtig god pris."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-300 overflow-hidden">
                  <img src="https://picsum.photos/seed/k3/100/100" alt="Kunde" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="font-bold text-sm">Anders H.</p>
                  <p className="text-xs text-slate-500">Boligejer, København K</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 bg-blue-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Sådan fungerer det</h2>
            <p className="text-slate-600">Tre simple trin til skinnende rene vinduer.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-blue-200 -translate-y-1/2 -z-10" />
            
            <div className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-3xl font-black text-blue-600 shadow-xl mb-6 group-hover:scale-110 transition-transform">1</div>
              <h3 className="text-xl font-bold mb-3">Kontakt os</h3>
              <p className="text-slate-600">Ring eller skriv til os på {phoneNumber}. Vi tager en hurtig snak om dine behov.</p>
            </div>
            
            <div className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-3xl font-black text-blue-600 shadow-xl mb-6 group-hover:scale-110 transition-transform">2</div>
              <h3 className="text-xl font-bold mb-3">Få et tilbud</h3>
              <p className="text-slate-600">Vi giver dig en fast og gennemsigtig pris med det samme. Ingen skjulte gebyrer.</p>
            </div>
            
            <div className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-3xl font-black text-white shadow-xl mb-6 group-hover:scale-110 transition-transform">3</div>
              <h3 className="text-xl font-bold mb-3">Vi udfører arbejdet</h3>
              <p className="text-slate-600">Vi kommer som aftalt og pudser dine vinduer til perfektion. Du nyder resultatet!</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://picsum.photos/seed/clean/800/600" alt="Vinduespudsning i gang" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
                <p className="text-4xl font-bold text-blue-600 mb-1">10+</p>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Års erfaring</p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6">Om Dansk Vinduespudsning</h2>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                Vi startede Dansk Vinduespudsning med en simpel vision: At gøre København K lidt lysere, én rude ad gangen. Som en lokal virksomhed i Indre By forstår vi vigtigheden af personlig service og pålidelighed.
              </p>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Vores team består af erfarne folk, der sætter en ære i deres håndværk. Vi bruger kun miljøvenlige produkter og de bedste teknikker for at sikre, at dine vinduer holder sig rene længere.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-blue-600" />
                  <span className="font-bold">Lokalt fokus</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-blue-600" />
                  <span className="font-bold">Personlig service</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-blue-600" />
                  <span className="font-bold">Miljøvenlig</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-blue-600" />
                  <span className="font-bold">Garanti</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-4xl font-bold mb-6">Kontakt os i dag</h2>
                <p className="text-slate-400 text-lg mb-10">Vi sidder klar til at hjælpe dig med et uforpligtende tilbud. Ring, send en SMS eller udfyld formularen.</p>
                
                <div className="space-y-8">
                  <a href={phoneLink} className="flex items-center gap-6 group">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                      <Phone size={32} />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Ring eller SMS direkte</p>
                      <p className="text-3xl font-bold text-white">{phoneNumber}</p>
                    </div>
                  </a>
                  
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center">
                      <MapPin size={32} className="text-blue-500" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Serviceområde</p>
                      <p className="text-xl font-bold text-white">Indre By & København K</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 p-6 bg-blue-600/10 border border-blue-500/20 rounded-2xl">
                  <p className="text-blue-400 font-bold mb-2 flex items-center gap-2">
                    <Clock size={18} /> Vi svarer hurtigt!
                  </p>
                  <p className="text-slate-300">Vi bestræber os på at besvare alle henvendelser inden for 2 timer i hverdagene.</p>
                </div>
              </div>

              <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Send os en besked</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Navn</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-slate-900" placeholder="Dit navn" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">Telefon</label>
                      <input type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-slate-900" placeholder="Dit nummer" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">Postnummer</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-slate-900" placeholder="F.eks. 1150" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Hvad skal vi hjælpe med?</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-slate-900 bg-white">
                      <option>Privat vinduespudsning</option>
                      <option>Erhvervspudsning</option>
                      <option>Abonnementsordning</option>
                      <option>Andet</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Besked (valgfri)</label>
                    <textarea className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-slate-900 h-24" placeholder="Skriv lidt om opgaven..."></textarea>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-100">
                    Send forespørgsel
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                  <ShieldCheck className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold tracking-tight text-white">Dansk <span className="text-blue-600">Vinduespudsning</span></span>
              </div>
              <p className="max-w-sm mb-6">
                Din lokale ekspert i professionel vinduespudsning i København K. Vi leverer kvalitet, stabilitet og skinnende rene ruder til både private og erhverv.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Hurtige links</h4>
              <ul className="space-y-4 text-sm">
                <li><button onClick={() => scrollToSection('services')} className="hover:text-blue-500 transition-colors">Ydelser</button></li>
                <li><button onClick={() => scrollToSection('usp')} className="hover:text-blue-500 transition-colors">Hvorfor vælge os?</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-blue-500 transition-colors">Sådan virker det</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-blue-500 transition-colors">Kontakt</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Kontakt Info</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Phone size={16} className="text-blue-500 mt-0.5" />
                  <a href={phoneLink} className="hover:text-white transition-colors">{phoneNumber}</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="text-blue-500 mt-0.5" />
                  <span>Indre By, 1150 København K</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={16} className="text-blue-500 mt-0.5" />
                  <span>Man - Fre: 07:00 - 17:00</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
            <p>© 2026 Dansk Vinduespudsning. Alle rettigheder forbeholdes.</p>
            <p>CVR: 12345678 (Placeholder)</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privatlivspolitik</a>
              <a href="#" className="hover:text-white transition-colors">Handelsbetingelser</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-6 left-6 right-6 z-40 md:hidden">
        <a 
          href={phoneLink}
          className="bg-blue-600 text-white w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-2xl shadow-blue-400 animate-bounce-subtle"
        >
          <Phone /> Ring nu: {phoneNumber}
        </a>
      </div>

      <style>{`
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-subtle {
          animation: bounce-subtle 3s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
