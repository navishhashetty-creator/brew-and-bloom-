import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  X,
  Download,
  Printer,
  Maximize2,
  Leaf,
  Info,
  Sparkles,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
import {
  ALL_MENU_ITEMS,
  DIETARY_MENUS,
  MENU_CATEGORIES,
  PROPOSED_MENU_ADDITIONS,
  type DietaryType,
  type MenuCategory,
  type MenuItem,
} from '../data/menuData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { BendGallery, type BendGalleryItem } from './BendGallery';
import { ImageWithFallback } from './ImageWithFallback';
import type { LightboxImage } from './LightboxModal';

interface MenuSectionProps {
  onEnlargeImage: (img: LightboxImage) => void;
}

const DIET_THUMBNAILS: Record<DietaryType, string> = {
  veg: '/src/assets/images/signature_pink_pasta_1797405574288.jpg',
  'non-veg': '/src/assets/images/signature_seoul_bowl_1797405572752.jpg',
  jain: '/src/assets/images/signature_sharing_platter_1797405574409.jpg',
};

const CATEGORY_SHOWCASE_IMAGES: Record<MenuCategory, string> = {
  'Signature Specials': '/src/assets/images/signature_pink_pasta_1797405574288.jpg',
  'Korean Specials': '/src/assets/images/signature_seoul_bowl_1797405572752.jpg',
  'Starters & Small Bites': '/src/assets/images/signature_sharing_platter_1797405574409.jpg',
  'Italian Specials': '/src/assets/images/signature_pink_pasta_1797405574288.jpg',
  'Burgers & Sandwiches': '/src/assets/images/cafe_coffee_waffle_1797405573099.jpg',
  'Wraps & Tacos': '/src/assets/images/hero_cafe_interior_1797405573078.jpg',
  'Chinese & Asian Specials': '/src/assets/images/signature_seoul_bowl_1797405572752.jpg',
  'Rice Bowls & Salads': '/src/assets/images/lounge_board_games_study_1797409163962.jpg',
};

function DietaryMark({ dietary }: { dietary: DietaryType }) {
  if (dietary === 'non-veg') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A84438] whitespace-nowrap shrink-0">
        <span
          aria-hidden="true"
          className="w-3.5 h-3.5 rounded-[2px] border border-[#A84438] flex items-center justify-center"
        >
          <span className="w-0 h-0 border-l-[3.5px] border-r-[3.5px] border-b-[6px] border-l-transparent border-r-transparent border-b-[#A84438]" />
        </span>
        <span>Non-Veg</span>
      </span>
    );
  }

  if (dietary === 'jain') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2E6F40] whitespace-nowrap shrink-0">
        <span
          aria-hidden="true"
          className="w-3.5 h-3.5 rounded-[2px] border border-[#2E6F40] flex items-center justify-center"
        >
          <Leaf className="w-2.5 h-2.5 text-[#2E6F40]" />
        </span>
        <span>Jain</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2E6F40] whitespace-nowrap shrink-0">
      <span
        aria-hidden="true"
        className="w-3.5 h-3.5 rounded-[2px] border border-[#2E6F40] flex items-center justify-center"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#2E6F40]" />
      </span>
      <span>Veg</span>
    </span>
  );
}

export function MenuSection({ onEnlargeImage }: MenuSectionProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0.04);
  const [activeDiet, setActiveDiet] = useState<DietaryType | 'upcoming'>('veg');
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchAllMenus, setSearchAllMenus] = useState(false);
  const [showPrintableModal, setShowPrintableModal] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [showFullCatalog, setShowFullCatalog] = useState(false);
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});
  const [bendTargetIndex, setBendTargetIndex] = useState<number | null>(null);
  const [focusedDishId, setFocusedDishId] = useState<string | null>(null);

  const shouldShowCatalog =
    showFullCatalog || searchQuery.trim().length > 0 || selectedCategory !== 'All' || searchAllMenus;

  const activeDietMeta = useMemo(
    () => DIETARY_MENUS.find((d) => d.id === activeDiet) ?? DIETARY_MENUS[0],
    [activeDiet]
  );

  // Curated animated Bend Gallery collection for the active dietary kitchen:
  // All 4 Signature Specials + 1 signature pick from every other category (11 dishes total)
  const bendDishes = useMemo(() => {
    const dietKey: DietaryType = activeDiet === 'upcoming' ? 'veg' : activeDiet;
    const pool = ALL_MENU_ITEMS.filter((item) => item.dietary === dietKey);

    const signatures = pool.filter((item) => item.category === 'Signature Specials');
    const categoryHighlights: MenuItem[] = [];

    for (const cat of MENU_CATEGORIES) {
      if (cat === 'Signature Specials') continue;
      const match = pool.find((item) => item.category === cat);
      if (match) {
        categoryHighlights.push(match);
      }
    }

    // Interleave signatures and highlights so every scroll step showcases rich variety
    const ordered = [...signatures, ...categoryHighlights];
    return ordered;
  }, [activeDiet]);

  const bendGalleryItems: BendGalleryItem[] = useMemo(
    () =>
      bendDishes.map((dish) => ({
        id: dish.id,
        src: dish.image || CATEGORY_SHOWCASE_IMAGES[dish.category] || DIET_THUMBNAILS[dish.dietary],
        alt: `${dish.name} — ${dish.category}`,
        title: dish.name,
        subtitle: dish.category,
        price: dish.price,
        badgeText: dish.isSignature ? 'Signature Special' : dish.category,
        dietary: dish.dietary,
      })),
    [bendDishes]
  );

  const focusedDish = useMemo(() => {
    return bendDishes.find((d) => d.id === focusedDishId) ?? bendDishes[0] ?? null;
  }, [bendDishes, focusedDishId]);

  useEffect(() => {
    setBendTargetIndex(null);
    if (bendDishes[0]) {
      setFocusedDishId(bendDishes[0].id);
    }
  }, [bendDishes]);

  const categoryCounts = useMemo(() => {
    const dietKey: DietaryType = activeDiet === 'upcoming' ? 'veg' : activeDiet;
    const baseItems = searchAllMenus
      ? ALL_MENU_ITEMS
      : ALL_MENU_ITEMS.filter((item) => item.dietary === dietKey);

    const counts: Record<string, number> = { All: baseItems.length };
    for (const cat of MENU_CATEGORIES) {
      counts[cat] = baseItems.filter((item) => item.category === cat).length;
    }
    return counts;
  }, [activeDiet, searchAllMenus]);

  const filteredItems = useMemo(() => {
    if (activeDiet === 'upcoming' && !searchAllMenus) return [];
    const normalized = searchQuery.trim().toLowerCase();

    return ALL_MENU_ITEMS.filter((item) => {
      if (!searchAllMenus && item.dietary !== activeDiet) return false;
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (!normalized) return true;
      return (
        item.name.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized) ||
        (item.description && item.description.toLowerCase().includes(normalized))
      );
    });
  }, [activeDiet, selectedCategory, searchQuery, searchAllMenus]);

  const groupedByCategory = useMemo(() => {
    const groups: { category: MenuCategory; items: MenuItem[] }[] = [];
    for (const cat of MENU_CATEGORIES) {
      const catItems = filteredItems.filter((item) => item.category === cat);
      if (catItems.length > 0) {
        groups.push({ category: cat, items: catItems });
      }
    }
    return groups;
  }, [filteredItems]);

  const toggleCategoryCollapse = (cat: string) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [cat]: !prev[cat],
    }));
  };

  const handleDownloadMenuHtml = () => {
    const dietKey: DietaryType = activeDiet === 'upcoming' ? 'veg' : activeDiet;
    const dietInfo = DIETARY_MENUS.find((d) => d.id === dietKey) ?? DIETARY_MENUS[0];
    const dietItems = ALL_MENU_ITEMS.filter((i) => i.dietary === dietKey);

    const sectionsHtml = MENU_CATEGORIES.map((cat) => {
      const rows = dietItems
        .filter((i) => i.category === cat)
        .map(
          (i) =>
            `<tr><td style="padding:6px 0;border-bottom:1px solid #eadcc9;"><strong>${i.name}</strong>${
              i.description ? `<br><span style="color:#684735;font-size:12px;">${i.description}</span>` : ''
            }</td><td style="padding:6px 0;border-bottom:1px solid #eadcc9;text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;">₹${i.price}</td></tr>`
        )
        .join('');
      return `<h3 style="margin:22px 0 8px;color:#3B261B;font-family:Georgia,serif;">${cat}</h3><table style="width:100%;border-collapse:collapse;font-size:14px;">${rows}</table>`;
    }).join('');

    const htmlContent = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Brew & Bloom Café — ${dietInfo.label}</title></head><body style="max-width:760px;margin:32px auto;padding:24px;font-family:system-ui,sans-serif;background:#FFF9F0;color:#3B261B;"><h1 style="margin:0 0 4px;font-family:Georgia,serif;">Brew &amp; Bloom Café</h1><p style="margin:0 0 16px;color:#8A4356;font-style:italic;">Sip. Snack. Socialise.</p><h2 style="margin:0 0 6px;">${dietInfo.label} (${dietInfo.dishCount} Dishes · ${dietInfo.priceRange})</h2><p style="margin:0 0 20px;font-size:13px;color:#684735;">${dietInfo.prepNote}</p>${sectionsHtml}<p style="margin-top:28px;font-size:12px;color:#684735;">Juhu Tara Road, Mumbai 400049 · +91 91375 27534 · Please inform our café team of any food allergies before placing your table request.</p></body></html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `brew-and-bloom-${dietKey}-menu.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const transitionKey = `${activeDiet}-${selectedCategory}-${searchAllMenus}`;

  return (
    <section
      id="menu"
      ref={ref}
      className={`py-16 lg:py-24 border-t border-[#684735]/10 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3B261B] text-balance">
              Our Menu &amp; Signature Specials
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#543728]">
              <span className="font-semibold tabular-nums">178</span> curated Vegetarian,
              Non-Vegetarian, and Jain dishes — scroll or drag the Bend Gallery to explore.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowPrintableModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#684735]/25 bg-[#FFF9F0] text-xs sm:text-sm font-medium text-[#3B261B] hover:bg-[#684735]/8 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4 text-[#684735]" aria-hidden="true" />
              <span>Print Menu Card</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadMenuHtml}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#684735] text-[#FFF9F0] text-xs sm:text-sm font-semibold hover:bg-[#4F3527] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Menu</span>
            </button>
          </div>
        </div>

        {/* Dietary Menu Switcher Bar */}
        <div
          role="tablist"
          aria-label="Dietary menu switcher"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8"
        >
          {DIETARY_MENUS.map((diet) => {
            const isSelected = activeDiet === diet.id && !searchAllMenus;
            return (
              <button
                key={diet.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveDiet(diet.id);
                  setSearchAllMenus(false);
                }}
                className={`text-left rounded-2xl border p-4 transition-all duration-200 ${
                  isSelected
                    ? 'bg-[#FFF9F0] border-[#684735] shadow-md -translate-y-0.5'
                    : 'bg-[#FFF9F0]/65 border-[#684735]/15 hover:bg-[#FFF9F0] hover:border-[#684735]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <DietaryMark dietary={diet.id} />
                  <span className="text-xs font-medium text-[#684735] tabular-nums whitespace-nowrap">
                    {diet.dishCount} · {diet.priceRange}
                  </span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-[#3B261B]">
                  {diet.label}
                </h3>
              </button>
            );
          })}

          <button
            role="tab"
            type="button"
            aria-selected={activeDiet === 'upcoming' && !searchAllMenus}
            onClick={() => {
              setActiveDiet('upcoming');
              setSearchAllMenus(false);
              setSelectedCategory('All');
            }}
            className={`text-left rounded-2xl border p-4 transition-all duration-200 ${
              activeDiet === 'upcoming' && !searchAllMenus
                ? 'bg-[#FFF9F0] border-[#8A4356] shadow-md -translate-y-0.5'
                : 'bg-[#FFF9F0]/65 border-[#684735]/15 hover:bg-[#FFF9F0] hover:border-[#8A4356]/40'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8A4356]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Proposed</span>
              </span>
              <span className="text-xs font-medium text-[#684735] whitespace-nowrap">Soon</span>
            </div>
            <h3 className="font-display text-base sm:text-lg font-semibold text-[#3B261B]">
              Drinks &amp; Desserts
            </h3>
          </button>
        </div>

        {/* Upcoming Beverages / Desserts / Combos Panel OR 3D Bend Gallery Menu Stage */}
        {activeDiet === 'upcoming' && !searchAllMenus ? (
          <div
            key="upcoming-panel"
            className="bg-[#FFF9F0] border border-[#684735]/15 rounded-2xl p-6 sm:p-8 animate-menu-reveal"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[#684735]/12">
              <div>
                <p className="text-xs font-medium text-[#8A4356] mb-1">
                  Upcoming Café Menu Expansion
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#3B261B]">
                  Beverages, Desserts &amp; Signature Combos
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveDiet('veg')}
                className="self-start sm:self-center px-4 py-2 rounded-lg border border-[#684735]/25 text-xs font-medium text-[#3B261B] hover:bg-[#FFF1DE] transition-colors whitespace-nowrap shrink-0"
              >
                Back to 178 Food Dishes
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
              {PROPOSED_MENU_ADDITIONS.map((group, idx) => (
                <div
                  key={group.id}
                  style={{ animationDelay: `${idx * 70}ms` }}
                  className="animate-menu-reveal flex flex-col justify-between p-5 rounded-xl bg-[#FFF1DE]/70 border border-[#684735]/12 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <p className="text-xs font-medium text-[#4A5F43] mb-1">{group.status}</p>
                    <h4 className="font-display text-xl font-semibold text-[#3B261B] mb-2">
                      {group.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#543728] leading-relaxed mb-4">
                      {group.description}
                    </p>
                    <ul className="space-y-3 border-t border-[#684735]/10 pt-4">
                      {group.previewItems.map((item) => (
                        <li key={item.name}>
                          <p className="text-sm font-medium text-[#3B261B]">{item.name}</p>
                          <p className="text-xs text-[#684735]">{item.note}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* BEND GALLERY ANIMATED MENU SHOWCASE */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch mb-10">
              {/* Left: 3D Bend Gallery Column */}
              <div className="lg:col-span-7">
                <BendGallery
                  items={bendGalleryItems}
                  infinite={true}
                  itemWidth={430}
                  aspectRatio={1.52}
                  gap={18}
                  perspective={920}
                  bendAngle={44}
                  bendCurve={1.32}
                  depth={118}
                  depthFocus={1}
                  wheelSpeed={0.9}
                  dragSpeed={1.25}
                  autoScroll={0.42}
                  pauseOnHover={true}
                  targetIndex={bendTargetIndex}
                  onActiveChange={(item) => setFocusedDishId(item.id)}
                  onItemClick={(item) => {
                    const matched = ALL_MENU_ITEMS.find((d) => d.id === item.id);
                    if (matched) setSelectedDish(matched);
                  }}
                />
              </div>

              {/* Right: Live Active Dish Inspector & Quick Category Jump */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                {focusedDish && (
                  <div
                    key={focusedDish.id}
                    className="bg-[#FFF9F0] border border-[#684735]/15 rounded-3xl p-6 sm:p-7 shadow-xs flex-1 flex flex-col justify-between animate-bloom-rise"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#684735]/12">
                        <DietaryMark dietary={focusedDish.dietary} />
                        <span className="text-xs font-medium text-[#684735]">
                          {focusedDish.category}
                        </span>
                      </div>

                      <div className="mt-5 flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#3B261B] leading-tight">
                          {focusedDish.name}
                        </h3>
                        <span className="text-xl sm:text-2xl font-semibold text-[#684735] tabular-nums shrink-0">
                          ₹{focusedDish.price}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-[#543728] leading-relaxed">
                        {focusedDish.description ||
                          `Prepared fresh to order in our ${activeDietMeta.shortLabel.toLowerCase()} kitchen with authentic café seasonings.`}
                      </p>

                      <div className="mt-5 p-3.5 rounded-xl bg-[#FFF1DE]/80 border border-[#684735]/12 space-y-1.5 text-xs text-[#543728]">
                        <p>
                          <span className="font-semibold text-[#3B261B]">Allergens:</span>{' '}
                          {focusedDish.allergens?.length
                            ? focusedDish.allergens.join(', ')
                            : 'Check with server at table'}
                        </p>
                        <p>
                          <span className="font-semibold text-[#3B261B]">Customisation:</span>{' '}
                          {focusedDish.customisable
                            ? 'Spice & cheese levels customisable on request'
                            : 'Served to our signature café recipe'}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#684735]/12 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onEnlargeImage({
                            src:
                              focusedDish.image ||
                              CATEGORY_SHOWCASE_IMAGES[focusedDish.category] ||
                              DIET_THUMBNAILS[focusedDish.dietary],
                            title: focusedDish.name,
                            caption: focusedDish.description || activeDietMeta.prepNote,
                            meta: `${activeDietMeta.label} · ${focusedDish.category} · ₹${focusedDish.price}`,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#684735] text-[#FFF9F0] text-xs font-semibold hover:bg-[#4F3527] transition-colors"
                      >
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Enlarge Photo</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedDish(focusedDish)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#684735]/25 bg-[#FFF9F0] text-xs font-medium text-[#3B261B] hover:bg-[#FFF1DE] transition-colors"
                      >
                        <span>Dish Info</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Quick Jump Carousel Selector for the Bend Gallery */}
                <div className="bg-[#FFF9F0] border border-[#684735]/15 rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <p className="text-xs font-semibold text-[#3B261B]">
                      Jump to a Highlight in the Bend Gallery
                    </p>
                    <span className="text-[11px] text-[#684735] tabular-nums">
                      {bendDishes.length} Featured
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {bendDishes.map((dish, idx) => {
                      const isCurrent = focusedDish?.id === dish.id;
                      return (
                        <button
                          key={dish.id}
                          type="button"
                          onClick={() => {
                            setBendTargetIndex(idx);
                            setFocusedDishId(dish.id);
                          }}
                          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors truncate max-w-[175px] ${
                            isCurrent
                              ? 'bg-[#684735] text-[#FFF9F0]'
                              : 'bg-[#FFF1DE]/80 text-[#543728] hover:bg-[#FFF1DE] hover:text-[#3B261B]'
                          }`}
                        >
                          {dish.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Full 178-Dish Search & Category Filter Controls */}
            <div className="bg-[#FFF9F0] border border-[#684735]/15 rounded-2xl p-4 sm:p-6 mb-6 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search
                    className="w-4 h-4 text-[#684735] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search ${searchAllMenus ? 'all 178 dishes' : activeDietMeta.label.toLowerCase()}...`}
                    aria-label="Search menu dishes"
                    className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#FFF1DE]/70 border border-[#684735]/20 text-sm text-[#3B261B] placeholder:text-[#684735]/65 focus:bg-[#FFF9F0] focus:border-[#684735] focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md text-[#684735] hover:bg-[#684735]/10 flex items-center justify-center"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#543728] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={searchAllMenus}
                      onChange={(e) => setSearchAllMenus(e.target.checked)}
                      className="w-4 h-4 accent-[#684735] rounded"
                    />
                    <span>All 178 dishes</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowFullCatalog((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#684735]/10 text-xs font-semibold text-[#3B261B] hover:bg-[#684735]/18 transition-colors whitespace-nowrap"
                  >
                    <span>
                      {shouldShowCatalog
                        ? `Hide Full List (${filteredItems.length})`
                        : `Browse All ${activeDietMeta.dishCount} Dishes`}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        shouldShowCatalog ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* 8 Category Filter Buttons */}
              <div
                role="tablist"
                aria-label="Menu category filter"
                className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === 'All'}
                  onClick={() => setSelectedCategory('All')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 tabular-nums ${
                    selectedCategory === 'All'
                      ? 'bg-[#684735] text-[#FFF9F0] shadow-xs'
                      : 'bg-[#FFF1DE]/75 text-[#543728] hover:bg-[#FFF1DE] hover:text-[#3B261B]'
                  }`}
                >
                  All ({categoryCounts.All})
                </button>

                {MENU_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 tabular-nums ${
                        isActive
                          ? 'bg-[#684735] text-[#FFF9F0] shadow-xs'
                          : 'bg-[#FFF1DE]/75 text-[#543728] hover:bg-[#FFF1DE] hover:text-[#3B261B]'
                      }`}
                    >
                      {category} ({categoryCounts[category] ?? 0})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Concise Kitchen & Allergen Note */}
            <div className="mb-6 px-4 py-3 rounded-xl bg-[#A8B5A2]/18 border border-[#4A5F43]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#3B261B]">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-[#4A5F43] shrink-0" aria-hidden="true" />
                <p>
                  <span className="font-semibold">
                    {searchAllMenus ? 'Allergen & Jain Note:' : `${activeDietMeta.label}:`}
                  </span>{' '}
                  {searchAllMenus
                    ? 'Jain dishes contain zero onion, garlic, potatoes, roots, or eggs. Ask staff about allergens.'
                    : activeDietMeta.prepNote}
                </p>
              </div>
            </div>

            {/* Full Categorized Menu Grid (Revealed on Browse, Search, or Category Click) */}
            {!shouldShowCatalog ? null : groupedByCategory.length === 0 ? (
              <div className="bg-[#FFF9F0] border border-[#684735]/15 rounded-2xl p-10 text-center animate-menu-reveal">
                <p className="font-display text-xl font-semibold text-[#3B261B]">
                  No dishes matched &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="text-sm text-[#684735] mt-2">
                  Try another keyword, switch dietary menus, or clear your active filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="mt-5 px-5 py-2.5 rounded-lg bg-[#684735] text-[#FFF9F0] text-xs font-semibold hover:bg-[#4F3527] transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div key={transitionKey} className="space-y-6">
                {groupedByCategory.map((group, groupIdx) => {
                  const isCollapsed = Boolean(collapsedCategories[group.category]);
                  return (
                    <div
                      key={group.category}
                      style={{ animationDelay: `${Math.min(groupIdx * 55, 280)}ms` }}
                      className="animate-menu-reveal bg-[#FFF9F0] border border-[#684735]/15 rounded-2xl p-5 sm:p-7"
                    >
                      <button
                        type="button"
                        onClick={() => toggleCategoryCollapse(group.category)}
                        aria-expanded={!isCollapsed}
                        className="w-full flex items-center justify-between gap-4 pb-3 border-b border-[#684735]/12 text-left group"
                      >
                        <div className="flex items-baseline gap-3">
                          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#3B261B] group-hover:text-[#684735] transition-colors">
                            {group.category}
                          </h3>
                          <span className="text-xs font-medium text-[#684735] tabular-nums whitespace-nowrap">
                            {group.items.length} {group.items.length === 1 ? 'dish' : 'dishes'}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#684735] transition-transform duration-200 ${
                            isCollapsed ? '-rotate-90' : 'rotate-0'
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {!isCollapsed && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 pt-2 animate-bloom-rise">
                          {group.items.map((item, itemIdx) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setSelectedDish(item)}
                              style={{ animationDelay: `${Math.min(itemIdx * 18, 220)}ms` }}
                              className="animate-menu-reveal group w-full text-left py-3.5 px-2.5 -mx-2.5 rounded-xl border-b border-[#684735]/10 last:border-b-0 flex items-start justify-between gap-4 hover:bg-[#FFF1DE]/75 transition-all duration-200 hover:translate-x-1"
                            >
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <DietaryMark dietary={item.dietary} />
                                  <h4 className="text-sm sm:text-[15px] font-medium text-[#3B261B] group-hover:text-[#684735] transition-colors">
                                    {item.name}
                                  </h4>
                                </div>

                                {item.description && (
                                  <p className="text-xs text-[#543728] mt-1 leading-relaxed">
                                    {item.description}
                                  </p>
                                )}

                                {(item.allergens?.length || item.customisable || item.isSignature) && (
                                  <p className="text-[11px] text-[#684735] mt-1">
                                    {[
                                      item.isSignature ? 'House Signature' : null,
                                      item.customisable ? 'Spice/Cheese Customisable' : null,
                                      item.allergens?.length
                                        ? `Allergens: ${item.allergens.join(', ')}`
                                        : null,
                                    ]
                                      .filter(Boolean)
                                      .join(' · ')}
                                  </p>
                                )}
                              </div>

                              <span className="text-sm sm:text-[15px] font-semibold text-[#3B261B] tabular-nums whitespace-nowrap shrink-0 transition-transform duration-200 group-hover:scale-105">
                                ₹{item.price}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Quick Dish Details Modal */}
      {selectedDish && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedDish.name}
          className="fixed inset-0 z-50 bg-[#23150E]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedDish(null)}
        >
          <div
            className="bg-[#FFF9F0] rounded-2xl border border-[#684735]/20 max-w-md w-full overflow-hidden shadow-2xl animate-modal-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/10] overflow-hidden relative">
              <ImageWithFallback
                src={
                  selectedDish.image ||
                  CATEGORY_SHOWCASE_IMAGES[selectedDish.category] ||
                  DIET_THUMBNAILS[selectedDish.dietary]
                }
                alt={selectedDish.name}
                fallbackTitle={selectedDish.name}
                fallbackSubtitle={selectedDish.category}
                className="w-full h-full"
              />
              <button
                type="button"
                onClick={() => setSelectedDish(null)}
                aria-label="Close dish details"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FFF9F0]/95 text-[#3B261B] hover:bg-[#684735] hover:text-[#FFF9F0] flex items-center justify-center shadow-md transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <DietaryMark dietary={selectedDish.dietary} />
                <span className="text-xs text-[#684735]">{selectedDish.category}</span>
              </div>

              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-2xl font-semibold text-[#3B261B]">
                  {selectedDish.name}
                </h3>
                <span className="text-lg font-semibold text-[#684735] tabular-nums shrink-0">
                  ₹{selectedDish.price}
                </span>
              </div>

              <p className="text-sm text-[#543728] leading-relaxed">
                {selectedDish.description ||
                  `Freshly prepared in-house under our ${
                    selectedDish.dietary === 'jain'
                      ? 'dedicated Jain kitchen (without onion, garlic, potatoes, root vegetables, or eggs)'
                      : selectedDish.dietary === 'non-veg'
                        ? 'Non-Vegetarian kitchen'
                        : '100% Vegetarian kitchen'
                  }.`}
              </p>

              <div className="pt-3 border-t border-[#684735]/12 space-y-1.5 text-xs text-[#684735]">
                <p>
                  <span className="font-medium text-[#3B261B]">Allergens:</span>{' '}
                  {selectedDish.allergens?.length
                    ? selectedDish.allergens.join(', ')
                    : 'No major allergens listed; verify with café staff before ordering at table.'}
                </p>
                <p>
                  <span className="font-medium text-[#3B261B]">Customisation:</span>{' '}
                  {selectedDish.customisable
                    ? 'Available for spice, cheese, or dressing adjustments upon request.'
                    : 'Ask your server for spice-level or side pairing recommendations.'}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <a
                  href="#contact"
                  onClick={() => setSelectedDish(null)}
                  className="text-xs font-medium text-[#684735] underline underline-offset-4 hover:text-[#3B261B]"
                >
                  Inquire about customisation
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  className="px-4 py-2 rounded-lg bg-[#684735] text-[#FFF9F0] text-xs font-semibold hover:bg-[#4F3527] transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* In-Page Printable Menu Modal */}
      {showPrintableModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Printable Café Menu Card"
          className="fixed inset-0 z-50 bg-[#23150E]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowPrintableModal(false)}
        >
          <div
            className="bg-[#FFF9F0] rounded-2xl border border-[#684735]/20 max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl animate-modal-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#684735]/15 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#3B261B]">
                  {activeDietMeta.label} — Printable Card
                </h3>
                <p className="text-xs text-[#684735] tabular-nums">
                  {activeDietMeta.dishCount} Dishes · {activeDietMeta.priceRange}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#684735] text-[#FFF9F0] text-xs font-semibold hover:bg-[#4F3527] transition-colors whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowPrintableModal(false)}
                  aria-label="Close printable menu preview"
                  className="w-9 h-9 rounded-lg border border-[#684735]/20 flex items-center justify-center text-[#3B261B] hover:bg-[#684735]/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-sm">
              <p className="text-xs text-[#543728] bg-[#FFF1DE] p-3 rounded-lg border border-[#684735]/12">
                {activeDietMeta.prepNote}
              </p>
              {MENU_CATEGORIES.map((category) => {
                const items = ALL_MENU_ITEMS.filter(
                  (i) => i.dietary === activeDietMeta.id && i.category === category
                );
                return (
                  <div key={category}>
                    <h4 className="font-display text-base font-semibold text-[#3B261B] border-b border-[#684735]/15 pb-1 mb-2">
                      {category}
                    </h4>
                    <ul className="space-y-1.5">
                      {items.map((dish) => (
                        <li key={dish.id} className="flex items-baseline justify-between gap-3">
                          <span className="text-[#3B261B]">{dish.name}</span>
                          <span className="tabular-nums font-medium text-[#684735] shrink-0">
                            ₹{dish.price}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
