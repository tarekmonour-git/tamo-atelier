import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Instagram, Facebook, MessageCircle, Mail } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

const CategoryDrawer = ({ isOpen, onClose, lang, categories, activeCategory, onSelectCategory }) => {
  const t = {
    categories: lang === 'pt' ? 'CATEGORIAS' : 'CATEGORIES',
    drop001: lang === 'pt' ? 'TODO DROP 001' : 'ALL DROP 001',
    tees: lang === 'pt' ? 'CAMISETAS HEAVYWEIGHT' : 'HEAVYWEIGHT TEES',
    polos: lang === 'pt' ? 'POLOS & CAMISAS' : 'POLOS & SHIRTS',
    pants: lang === 'pt' ? 'CARGOS & CALÇAS' : 'CARGOS & TROUSERS',
    sets: lang === 'pt' ? 'CONJUNTOS' : 'CO-ORD SETS',
    footwear: lang === 'pt' ? 'CALÇADO' : 'FOOTWEAR',
    headwear: lang === 'pt' ? 'BONÉS & CHAPÉUS' : 'HEADWEAR & CAPS',
    bags: lang === 'pt' ? 'BOLSAS & ACESSÓRIOS' : 'BAGS & ACCESSORIES',
    drop002: 'DROP 002'
  };

  const navItems = [
    { id: 'all', label: t.drop001 },
    { id: 'tees', label: t.tees, count: categories.teesCount },
    { id: 'polos', label: t.polos, count: categories.polosCount },
    { id: 'pants', label: t.pants, count: categories.pantsCount },
    { id: 'sets', label: t.sets, count: categories.setsCount },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 z-50 w-[85vw] max-w-[360px] h-[100dvh] bg-[#0B0B0B] text-[#F5F2ED] border-r border-white/10 flex flex-col"
          >
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <span className="font-display font-bold text-lg">TAMO</span>
              <span className="font-mono text-xs tracking-widest">{t.categories}</span>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              <div className="space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => { onSelectCategory(item.id); onClose(); }}
                    className={`group flex items-center w-full py-3 px-4 font-mono text-xs uppercase tracking-widest transition-all ${activeCategory === item.id ? 'text-[#F5F2ED]' : 'text-[#F5F2ED]/60 hover:text-[#F5F2ED]'}`}
                  >
                    <div className={`w-1 h-5 mr-4 transition-colors ${activeCategory === item.id ? 'bg-[#8B0D1A]' : 'bg-transparent group-hover:bg-[#8B0D1A]/50'}`} />
                    {item.label} {item.count !== undefined ? `(${item.count})` : ''}
                  </button>
                ))}
              </div>

              <div className="pt-8 border-t border-white/10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[10px] font-mono text-[#F5F2ED]/40 tracking-widest uppercase italic">{t.drop002}</span>
                  <div className="h-px flex-1 border-t border-dashed border-[#8B0D1A]" />
                </div>
                {[t.footwear, t.headwear, t.bags].map((label, idx) => (
                  <div key={idx} className="flex items-center py-3 px-4 font-mono text-xs uppercase tracking-widest text-[#F5F2ED]/30 cursor-not-allowed">
                    {label}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 border-t border-white/10">
              <div className="flex gap-4 mb-6">
                <a href={BRAND_CONFIG.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-[#8B0D1A]"><Instagram className="w-5 h-5" /></a>
                <a href={BRAND_CONFIG.socials.facebook} target="_blank" rel="noreferrer" className="hover:text-[#8B0D1A]"><Facebook className="w-5 h-5" /></a>
                <a href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`} target="_blank" rel="noreferrer" className="hover:text-[#8B0D1A]"><MessageCircle className="w-5 h-5" /></a>
                <a href={`mailto:${BRAND_CONFIG.email}`} className="hover:text-[#8B0D1A]"><Mail className="w-5 h-5" /></a>
              </div>
              <div className="font-mono text-[10px] tracking-[0.2em] text-[#F5F2ED]/50">{BRAND_CONFIG.location}</div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CategoryDrawer;
