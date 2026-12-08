import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

type MenuItemData = {
  name: string;
  price: string;
  desc?: string;
  image?: string;
  addons?: React.ReactNode;
  category: string;
  badge?: string;
};

const menuCategories = ['Burgers', 'Κρέπες', 'Hot Dogs & Potatoes', 'Club Sandwich & Μερίδες', 'Drinks'] as const;
type MenuCategory = typeof menuCategories[number];

function AddonCategory({ name, items }: { name: string, items: {n: string, p: string}[] }) {
  return (
    <div className="leading-loose">
      <span className="text-zinc-200 font-semibold mr-2">{name}:</span>
      <span className="text-zinc-300">
        {items.map((item, i) => (
          <span key={i}>
            {item.n} <span className="text-zinc-400 text-xs">+{item.p}€</span>
            {i < items.length - 1 ? ' • ' : ''}
          </span>
        ))}
      </span>
    </div>
  );
}

const burgerAddons = (
  <div className="mt-6">
    <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">Extras</h4>
    <div className="space-y-4 text-sm">
      <AddonCategory name="Υλικά" items={[ {n: "Bacon", p: "1.00"}, {n: "Cheddar", p: "0.90"} ]} />
      <AddonCategory name="Dips" items={[ {n: "El Barrio red sauce", p: "0.80"}, {n: "Truffle sauce", p: "0.80"}, {n: "Cheddar sauce", p: "1.00"} ]} />
    </div>
  </div>
);

const crepeAddons = (
  <div className="mt-6">
    <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">Προσθετα</h4>
    <div className="space-y-4 text-sm">
      <AddonCategory name="Πραλίνες" items={[ {n: "Φράουλα", p: "1.50"}, {n: "Lotus", p: "1.50"}, {n: "Λευκή σοκολάτα", p: "1.50"}, {n: "Μπουγάτσα", p: "1.50"}, {n: "Bueno", p: "1.50"} ]} />
      <AddonCategory name="Μπισκότα" items={[ {n: "Πτι-μπερ", p: "0.70"}, {n: "Oreo", p: "0.80"}, {n: "Cookies", p: "0.80"} ]} />
      <AddonCategory name="Φρούτα" items={[ {n: "Μπανάνα", p: "0.80"}, {n: "Φράουλα", p: "1.00"} ]} />
      <AddonCategory name="Σιρόπια" items={[ {n: "Καραμέλα", p: "1.00"}, {n: "Φράουλα", p: "1.00"}, {n: "Βύσσινο", p: "1.00"} ]} />
      <AddonCategory name="Extras" items={[ {n: "Kinder Bueno", p: "1.50"}, {n: "Caprice", p: "1.50"}, {n: "Maltesers", p: "1.50"}, {n: "Kit Kat", p: "1.50"}, {n: "Lila Pause", p: "1.50"}, {n: "Καρύδα", p: "0.80"}, {n: "Αμύγδαλο φιλέ", p: "1.00"} ]} />
    </div>
  </div>
);

const savoryAddons = (
  <div className="mt-6">
    <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">Φτιαξτε το δικο σας</h4>
    <div className="space-y-4 text-sm">
      <AddonCategory name="Κρεατικά" items={[ {n: "Μπιφτέκι", p: "1.80"}, {n: "Κοτομπουκιές", p: "1.60"}, {n: "Φιλέτο κοτόπουλο", p: "1.60"}, {n: "Ψίχα κοτόπουλο", p: "1.50"}, {n: "Λουκάνικο Φρανκφούρτης", p: "1.60"}, {n: "Λουκάνικο ριγανάτο", p: "1.60"} ]} />
      <AddonCategory name="Τυριά" items={[ {n: "Τυρί τριμμένο", p: "1.20"}, {n: "Τυρί σε φέτες", p: "0.80"}, {n: "Cheddar", p: "1.00"}, {n: "Φέτα", p: "1.20"}, {n: "Φιλαδέλφια", p: "1.50"}, {n: "Τυροκροκέτες", p: "1.00"} ]} />
      <AddonCategory name="Αλλαντικά" items={[ {n: "Μπέικον", p: "1.00"}, {n: "Ζαμπόν", p: "0.80"}, {n: "Γαλοπούλα", p: "0.80"}, {n: "Σαλάμι", p: "1.00"} ]} />
      <AddonCategory name="Extras" items={[ {n: "Αυγό βραστό", p: "0.80"}, {n: "Ομελέτα", p: "1.20"} ]} />
      <AddonCategory name="Λαχανικά" items={[ {n: "Ντομάτα", p: "0.50"}, {n: "Μαρούλι", p: "0.50"}, {n: "Πιπεριά", p: "0.50"}, {n: "Καλαμπόκι", p: "0.50"}, {n: "Crispy κρεμμύδι", p: "0.60"}, {n: "Ελιές", p: "0.70"}, {n: "Μανιτάρια", p: "0.80"}, {n: "Πίκλες", p: "0.80"} ]} />
      <AddonCategory name="Σάλτσες" items={[ {n: "El Barrio (14 συστ.)", p: "1.30"}, {n: "Ουγγαρία", p: "0.70"}, {n: "Τζατζίκι", p: "0.70"}, {n: "Τυροκαυτερή", p: "0.70"}, {n: "Ρώσικη", p: "0.70"}, {n: "Μαγιονέζα", p: "0.70"}, {n: "Ροζ σως", p: "0.70"}, {n: "Κίτρινη σως", p: "0.70"}, {n: "Sweet chilli", p: "0.70"}, {n: "Κέτσαπ", p: "0.70"}, {n: "Μουστάρδα", p: "0.70"} ]} />
    </div>
  </div>
);

const menuItems: MenuItemData[] = [
  // Burgers
  { category: 'Burgers', name: "Smashed Cheeseburger", price: "7,00 €", desc: "smashed beef burger, bacon, cheddar, πίκλα, αγγούρι, El Barrio κόκκινη σως", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80", addons: burgerAddons, badge: "🥇 No1 στις πωλήσεις" },
  { category: 'Burgers', name: "Doubled Smashed Cheeseburger", price: "8,60 €", desc: "double smashed beef burger, bacon, cheddar, πίκλα, αγγούρι, El Barrio κόκκινη σως", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80", addons: burgerAddons },
  { category: 'Burgers', name: "Golden Crust Chicken Burger", price: "8,00 €", desc: "handmade crust chicken, bacon, sweet chilli sauce και coleslaw", image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80", addons: burgerAddons, badge: "🥉 No3 στις πωλήσεις" },
  { category: 'Burgers', name: "El Barrio Burger", price: "8,90 €", desc: "200gr beef burger, cheddar, bacon, iceberg και El Barrio handmade sauce", image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80", addons: burgerAddons },
  { category: 'Burgers', name: "Truffle Double Burger", price: "8,50 €", desc: "double smashed beef burger, bacon, cheddar, truffle sauce", image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80", addons: burgerAddons, badge: "🥈 No2 στις πωλήσεις" },
  
  // Κρέπες
  { category: 'Κρέπες', name: "Φυλλο Κρεπας XL + Σοκολατα", price: "3,20 €", image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80", addons: crepeAddons },
  { category: 'Κρέπες', name: "Κρεπα Αλμυρη (Φυλλο XL + Πατατα)", price: "2,50 €", image: "https://images.unsplash.com/photo-1584278858534-55fa845eb33d?auto=format&fit=crop&w=800&q=80", addons: savoryAddons },
  { category: 'Κρέπες', name: "Σαντουιτς (Ψωμακι + Πατατα)", price: "2,00 €", image: "https://images.unsplash.com/photo-1619881589316-56c7f9e6b587?auto=format&fit=crop&w=800&q=80", addons: savoryAddons },

  // Hot Dogs & Potatoes
  { category: 'Hot Dogs & Potatoes', name: "Hot Dog", price: "4,00 €", desc: "λουκάνικο Φρανκφούρτης, crispy onion, κέτσαπ, μουστάρδα", image: "https://images.unsplash.com/photo-1612392062631-94dd858cba88?auto=format&fit=crop&w=800&q=80" },
  { category: 'Hot Dogs & Potatoes', name: "Πατατα", price: "4,00 €", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80" },
  { category: 'Hot Dogs & Potatoes', name: "Cheddar Max Bacon", price: "5,90 €", desc: "πατάτα, cheddar sauce, bacon", image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=800&q=80" },
  { category: 'Hot Dogs & Potatoes', name: "Truffle Max Parmesan", price: "5,90 €", desc: "πατάτα, mayo truffle sauce, παρμεζάνα τριμμένη", image: "https://images.unsplash.com/photo-1630431341973-02e1b662ce3b?auto=format&fit=crop&w=800&q=80" },

  // Club Sandwich & Μερίδες
  { category: 'Club Sandwich & Μερίδες', name: "Chicken Club Sandwich", price: "8,20 €", desc: "φιλέτο κοτόπουλο, bacon, γαλοπούλα, τυρί, μαγιονέζα, iceberg, ντομάτα", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80" },
  { category: 'Club Sandwich & Μερίδες', name: "Club Sandwich", price: "6,50 €", desc: "ζαμπόν, bacon, τυρί, μαγιονέζα, iceberg, ντομάτα", image: "https://images.unsplash.com/photo-1553909489-cd47cebeafa8?auto=format&fit=crop&w=800&q=80" },
  { category: 'Club Sandwich & Μερίδες', name: "Golden Chicken Crust (Μερίδα)", price: "6,90 €", desc: "handmade chicken crust, πατάτες, coleslaw", image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=800&q=80" },
  { category: 'Club Sandwich & Μερίδες', name: "Σαλατα Κοτοπουλο", price: "7,50 €", desc: "iceberg, ανάμεικτη σαλάτα, παναρισμένο κοτόπουλο, καλαμπόκι, handmade Caesar, παρμεζάνα", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80" },

  // Drinks
  { category: 'Drinks', name: "Alpha 330ml", price: "1.70 €", image: "https://images.unsplash.com/photo-1614316311816-015e10034a75?auto=format&fit=crop&w=800&q=80" },
  { category: 'Drinks', name: "Amstel 330ml", price: "1.70 €", image: "https://images.unsplash.com/photo-1614316311816-015e10034a75?auto=format&fit=crop&w=800&q=80" },
  { category: 'Drinks', name: "Mamos 330ml", price: "1.70 €", image: "https://images.unsplash.com/photo-1614316311816-015e10034a75?auto=format&fit=crop&w=800&q=80" },
  { category: 'Drinks', name: "Coca Cola 330ml", price: "1.70 €", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80" },
  { category: 'Drinks', name: "Coca Cola Zero 330ml", price: "1.70 €", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80" },
  { category: 'Drinks', name: "Coca Cola Light 330ml", price: "1.70 €", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80" },
  { category: 'Drinks', name: "Coca Cola 500ml", price: "2.00 €", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80" },
  { category: 'Drinks', name: "Coca Cola 1L", price: "2.40 €", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80" },
  { category: 'Drinks', name: "Fanta (Blue/Orange/Lemon)", price: "1.70 €", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80" },
  { category: 'Drinks', name: "Sprite 330ml", price: "1.70 €", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80" },
  { category: 'Drinks', name: "Schweppes (Soda/Orange/Lemon)", price: "1.70 €", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80" },
  { category: 'Drinks', name: "Amita Motion 330ml", price: "1.80 €", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80" },
  { category: 'Drinks', name: "Aura Νερό 500ml", price: "0.50 €", image: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=800&q=80" },
  { category: 'Drinks', name: "Aura Νερό 1L", price: "1.80 €", image: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=800&q=80" },
];

function MenuCard({ item, onClick }: { item: MenuItemData, onClick: (item: MenuItemData) => void }) {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden cursor-pointer group flex flex-col h-full shadow-lg"
      onClick={() => onClick(item)}
    >
      <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-zinc-800">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-80" />
        {item.badge && (
          <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg">
            {item.badge}
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h4 className="font-bold text-xl text-white uppercase tracking-wide group-hover:text-primary transition-colors mb-2">{item.name}</h4>
        {item.desc && (
          <p className="text-zinc-400 text-sm line-clamp-2 mb-4 flex-grow">{item.desc}</p>
        )}
        <div className="mt-auto pt-4 border-t border-zinc-800/50 flex justify-between items-center">
          <span className="text-primary font-bold text-xl">{item.price}</span>
          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-primary transition-colors">
            <svg className="w-4 h-4 text-zinc-400 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Menu() {
  const [selectedItem, setSelectedItem] = useState<MenuItemData | null>(null);
  const [activeTab, setActiveTab] = useState<MenuCategory>('Burgers');

  const filteredItems = menuItems.filter(item => item.category === activeTab);

  return (
    <div className="w-full">
      <div className="text-center mb-12">
        <motion.h2 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeIn}
          className="font-display text-5xl md:text-6xl font-black uppercase text-primary mb-6 tracking-tight"
        >
          MENOY
        </motion.h2>
        <motion.p 
          className="text-zinc-400 text-lg max-w-2xl mx-auto"
          variants={{
            initial: { opacity: 1 },
            animate: { opacity: 1, transition: { staggerChildren: 0.015 } }
          }}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {"Φτιαγμένο με πάθος, σερβίρεται φρέσκο. Εξερευνήστε την πλήρη επιλογή μας από κλασικά street food.".split("").map((char, index) => (
            <motion.span key={index} variants={{ initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } }}>{char}</motion.span>
          ))}
        </motion.p>
      </div>

      {/* Category Tabs */}
      <div className="flex overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center gap-2 sm:gap-4 mb-12 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {menuCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveTab(category)}
            className={`whitespace-nowrap shrink-0 px-4 py-2 rounded-full text-sm sm:text-base font-bold uppercase tracking-wider transition-all duration-300 ${
              activeTab === category 
                ? 'bg-primary text-white shadow-[0_0_15px_rgba(249,115,22,0.4)]' 
                : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white border border-zinc-800'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <MenuCard key={`${item.category}-${item.name}-${index}`} item={item} onClick={setSelectedItem} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-56 sm:h-72 w-full bg-zinc-800 shrink-0">
                <img 
                  src={selectedItem.image} 
                  alt={selectedItem.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-md transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 sm:p-8 overflow-y-auto custom-scrollbar">
                <div className="flex justify-between items-start gap-4 mb-4">
                  <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white leading-tight">
                    {selectedItem.name}
                  </h3>
                  <span className="text-primary font-bold text-xl sm:text-2xl whitespace-nowrap">
                    {selectedItem.price}
                  </span>
                </div>
                {selectedItem.desc ? (
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Συστατικά / Περιγραφή</h4>
                    <p className="text-zinc-200 text-lg leading-loose">
                      {selectedItem.desc}
                    </p>
                  </div>
                ) : !selectedItem.addons ? (
                  <p className="text-zinc-500 italic">Δεν υπάρχει διαθέσιμη περιγραφή.</p>
                ) : null}
                
                {selectedItem.addons && (
                  <div className="mt-6">
                    {selectedItem.addons}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
