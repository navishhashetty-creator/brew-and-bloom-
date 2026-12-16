export type DietaryType = 'veg' | 'non-veg' | 'jain';

export type MenuCategory =
  | 'Starters & Small Bites'
  | 'Burgers & Sandwiches'
  | 'Wraps & Tacos'
  | 'Italian Specials'
  | 'Korean Specials'
  | 'Chinese & Asian Specials'
  | 'Rice Bowls & Salads'
  | 'Signature Specials';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  dietary: DietaryType;
  category: MenuCategory;
  description?: string;
  isSignature?: boolean;
  allergens?: string[];
  image?: string;
  customisable?: boolean;
}

export interface DietaryMenuMeta {
  id: DietaryType;
  label: string;
  shortLabel: string;
  dishCount: number;
  priceRange: string;
  subtitle: string;
  prepNote: string;
}

export const DIETARY_MENUS: DietaryMenuMeta[] = [
  {
    id: 'veg',
    label: 'Vegetarian Menu',
    shortLabel: 'Vegetarian',
    dishCount: 67,
    priceRange: '₹119–₹499',
    subtitle: 'Fresh comfort plates, global street bites, and artisan pasta.',
    prepNote:
      '100% vegetarian kitchen preparation. Most dishes can be customised for spice level or cheese preference upon request.',
  },
  {
    id: 'non-veg',
    label: 'Non-Vegetarian Menu',
    shortLabel: 'Non-Vegetarian',
    dishCount: 60,
    priceRange: '₹189–₹599',
    subtitle: 'Char-grilled chicken, crispy Korean classics, and hearty sharing platters.',
    prepNote:
      'Prepared in dedicated non-vegetarian prep zones. Ask our team for spice customisations or extra protein add-ons.',
  },
  {
    id: 'jain',
    label: 'Jain Menu',
    shortLabel: 'Jain Friendly',
    dishCount: 51,
    priceRange: '₹119–₹499',
    subtitle: 'Dedicated recipes crafted with zero compromise on crunch or flavour.',
    prepNote:
      'Prepared strictly without onion, garlic, potatoes, root vegetables, or eggs using separate prep utensils.',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters & Small Bites',
  'Burgers & Sandwiches',
  'Wraps & Tacos',
  'Italian Specials',
  'Korean Specials',
  'Chinese & Asian Specials',
  'Rice Bowls & Salads',
  'Signature Specials',
];

export interface ProposedAdditionCategory {
  id: string;
  title: string;
  status: string;
  description: string;
  previewItems: { name: string; note: string }[];
}

export const PROPOSED_MENU_ADDITIONS: ProposedAdditionCategory[] = [
  {
    id: 'beverages',
    title: 'Artisanal Beverages',
    status: 'Launching Soon',
    description:
      'Specialty hot & iced brews, matcha infusions, botanical coolers, and personalised cup art.',
    previewItems: [
      { name: 'Rosewater Iced Latte', note: 'Double espresso, oat milk, edible blush petals' },
      { name: 'Strawberry Cloud Matcha', note: 'Ceremonial matcha layered over berry cream' },
      { name: 'Hazelnut Bloom Cold Brew', note: '18-hour steep with toasted hazelnut foam' },
      { name: 'Hibiscus Mint Cooler', note: 'Sparkling botanical refresher with fresh mint' },
    ],
  },
  {
    id: 'desserts',
    title: 'Floral Patisserie & Waffles',
    status: 'Launching Soon',
    description:
      'Eggless cafe bakes, crisp Belgian waffles, and celebration slices crafted for sweet cravings.',
    previewItems: [
      { name: 'Berry Velvet Belgian Waffle', note: 'Fresh strawberries, blueberries & warm ganache' },
      { name: 'Pistachio Rose Tres Leches', note: 'Cardamom sponge soaked in saffron-rose milk' },
      { name: 'Biscoff Lotus Cheesecake', note: 'Whipped cream cheese over spiced cookie crust' },
    ],
  },
  {
    id: 'combos',
    title: 'Squad & Study Combos',
    status: 'Launching Soon',
    description:
      'Curated multi-plate table bundles designed for campus squads, work sprints, and birthday meetups.',
    previewItems: [
      { name: 'Study Sprint Solo Combo', note: 'Any Sandwich or Wrap + Classic Brew' },
      { name: 'Table of Four Platter', note: 'Signature Sharing Platter + 4 Seasonal Coolers' },
    ],
  },
];

export const ALL_MENU_ITEMS: MenuItem[] = [
  // ==========================================
  // VEGETARIAN MENU (67 Dishes)
  // ==========================================
  // Starters & Small Bites (11)
  { id: 'veg-1', name: 'Classic French Fries', price: 119, dietary: 'veg', category: 'Starters & Small Bites', customisable: true },
  { id: 'veg-2', name: 'Peri-Peri Fries', price: 149, dietary: 'veg', category: 'Starters & Small Bites', customisable: true },
  { id: 'veg-3', name: 'Loaded Cheese Fries', price: 189, dietary: 'veg', category: 'Starters & Small Bites', allergens: ['Dairy'], customisable: true },
  { id: 'veg-4', name: 'Mexican Loaded Nachos', price: 199, dietary: 'veg', category: 'Starters & Small Bites', allergens: ['Dairy'], customisable: true },
  { id: 'veg-5', name: 'Mozzarella Cheese Sticks', price: 219, dietary: 'veg', category: 'Starters & Small Bites', allergens: ['Dairy', 'Gluten'] },
  { id: 'veg-6', name: 'Crispy Corn', price: 169, dietary: 'veg', category: 'Starters & Small Bites', customisable: true },
  { id: 'veg-7', name: 'Chilli Cheese Toast', price: 149, dietary: 'veg', category: 'Starters & Small Bites', allergens: ['Dairy', 'Gluten'] },
  { id: 'veg-8', name: 'Cheesy Garlic Bread', price: 169, dietary: 'veg', category: 'Starters & Small Bites', allergens: ['Dairy', 'Gluten'] },
  { id: 'veg-9', name: 'Paneer Popcorn', price: 199, dietary: 'veg', category: 'Starters & Small Bites', allergens: ['Dairy', 'Gluten'] },
  { id: 'veg-10', name: 'Crispy Lotus Stem', price: 229, dietary: 'veg', category: 'Starters & Small Bites', allergens: ['Soy', 'Sesame'] },
  { id: 'veg-11', name: 'Potato Cheese Balls', price: 179, dietary: 'veg', category: 'Starters & Small Bites', allergens: ['Dairy', 'Gluten'] },

  // Burgers & Sandwiches (8)
  { id: 'veg-12', name: 'Classic Veg Burger', price: 149, dietary: 'veg', category: 'Burgers & Sandwiches', allergens: ['Gluten'], customisable: true },
  { id: 'veg-13', name: 'Crispy Paneer Burger', price: 199, dietary: 'veg', category: 'Burgers & Sandwiches', allergens: ['Dairy', 'Gluten'], customisable: true },
  { id: 'veg-14', name: 'Korean Spicy Veg Burger', price: 229, dietary: 'veg', category: 'Burgers & Sandwiches', allergens: ['Gluten', 'Soy', 'Sesame'], customisable: true },
  { id: 'veg-15', name: 'Mushroom Cheese Burger', price: 249, dietary: 'veg', category: 'Burgers & Sandwiches', allergens: ['Dairy', 'Gluten'] },
  { id: 'veg-16', name: 'Bombay Grilled Sandwich', price: 159, dietary: 'veg', category: 'Burgers & Sandwiches', allergens: ['Dairy', 'Gluten'], customisable: true },
  { id: 'veg-17', name: 'Corn & Cheese Sandwich', price: 179, dietary: 'veg', category: 'Burgers & Sandwiches', allergens: ['Dairy', 'Gluten'] },
  { id: 'veg-18', name: 'Paneer Tikka Sandwich', price: 199, dietary: 'veg', category: 'Burgers & Sandwiches', allergens: ['Dairy', 'Gluten'] },
  { id: 'veg-19', name: 'Pesto Veg Sandwich', price: 229, dietary: 'veg', category: 'Burgers & Sandwiches', allergens: ['Dairy', 'Gluten', 'Nuts'] },

  // Wraps & Tacos (7)
  { id: 'veg-20', name: 'Paneer Tikka Wrap', price: 189, dietary: 'veg', category: 'Wraps & Tacos', allergens: ['Dairy', 'Gluten'], customisable: true },
  { id: 'veg-21', name: 'Mexican Veg Wrap', price: 179, dietary: 'veg', category: 'Wraps & Tacos', allergens: ['Gluten'], customisable: true },
  { id: 'veg-22', name: 'Crispy Veg Wrap', price: 169, dietary: 'veg', category: 'Wraps & Tacos', allergens: ['Gluten'] },
  { id: 'veg-23', name: 'Cheesy Corn Wrap', price: 179, dietary: 'veg', category: 'Wraps & Tacos', allergens: ['Dairy', 'Gluten'] },
  { id: 'veg-24', name: 'Mexican Bean Tacos', price: 219, dietary: 'veg', category: 'Wraps & Tacos', allergens: ['Dairy'] },
  { id: 'veg-25', name: 'Spicy Paneer Tacos', price: 249, dietary: 'veg', category: 'Wraps & Tacos', allergens: ['Dairy'] },
  { id: 'veg-26', name: 'Veg Quesadilla', price: 229, dietary: 'veg', category: 'Wraps & Tacos', allergens: ['Dairy', 'Gluten'] },

  // Italian Specials (11)
  { id: 'veg-27', name: 'Margherita Pizza', price: 249, dietary: 'veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'], customisable: true },
  { id: 'veg-28', name: 'Farmhouse Pizza', price: 299, dietary: 'veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'], customisable: true },
  { id: 'veg-29', name: 'Paneer Tikka Pizza', price: 329, dietary: 'veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'veg-30', name: 'Mushroom & Cheese Pizza', price: 349, dietary: 'veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'veg-31', name: 'Pesto Pizza', price: 329, dietary: 'veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten', 'Nuts'] },
  { id: 'veg-32', name: 'White Sauce Pasta', price: 249, dietary: 'veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'], customisable: true },
  { id: 'veg-33', name: 'Red Sauce Pasta', price: 229, dietary: 'veg', category: 'Italian Specials', allergens: ['Gluten'], customisable: true },
  { id: 'veg-34', name: 'Pink Sauce Pasta', price: 269, dietary: 'veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'], customisable: true },
  { id: 'veg-35', name: 'Creamy Pesto Pasta', price: 289, dietary: 'veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten', 'Nuts'] },
  { id: 'veg-36', name: 'Baked Mac & Cheese', price: 299, dietary: 'veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'veg-37', name: 'Mushroom Risotto', price: 329, dietary: 'veg', category: 'Italian Specials', allergens: ['Dairy'] },

  // Korean Specials (7)
  { id: 'veg-38', name: 'Korean Spicy Veg Ramen', price: 249, dietary: 'veg', category: 'Korean Specials', allergens: ['Gluten', 'Soy', 'Sesame'], customisable: true },
  { id: 'veg-39', name: 'Korean Cheese Ramen', price: 279, dietary: 'veg', category: 'Korean Specials', allergens: ['Dairy', 'Gluten', 'Soy'] },
  { id: 'veg-40', name: 'Veg Tteokbokki', price: 289, dietary: 'veg', category: 'Korean Specials', allergens: ['Soy', 'Sesame'] },
  { id: 'veg-41', name: 'Korean Cream Cheese Bun', price: 189, dietary: 'veg', category: 'Korean Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'veg-42', name: 'Korean Crispy Cauliflower', price: 219, dietary: 'veg', category: 'Korean Specials', allergens: ['Gluten', 'Soy', 'Sesame'] },
  { id: 'veg-43', name: 'Korean Veg Corn Dog', price: 199, dietary: 'veg', category: 'Korean Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'veg-44', name: 'Korean Veg Rice Bowl', price: 279, dietary: 'veg', category: 'Korean Specials', allergens: ['Soy', 'Sesame'] },

  // Chinese & Asian Specials (12)
  { id: 'veg-45', name: 'Veg Hakka Noodles', price: 189, dietary: 'veg', category: 'Chinese & Asian Specials', allergens: ['Gluten', 'Soy'], customisable: true },
  { id: 'veg-46', name: 'Schezwan Noodles', price: 219, dietary: 'veg', category: 'Chinese & Asian Specials', allergens: ['Gluten', 'Soy'] },
  { id: 'veg-47', name: 'Chilli Garlic Noodles', price: 229, dietary: 'veg', category: 'Chinese & Asian Specials', allergens: ['Gluten', 'Soy'] },
  { id: 'veg-48', name: 'Veg Fried Rice', price: 189, dietary: 'veg', category: 'Chinese & Asian Specials', allergens: ['Soy'] },
  { id: 'veg-49', name: 'Schezwan Fried Rice', price: 219, dietary: 'veg', category: 'Chinese & Asian Specials', allergens: ['Soy'] },
  { id: 'veg-50', name: 'Paneer Chilli', price: 249, dietary: 'veg', category: 'Chinese & Asian Specials', allergens: ['Dairy', 'Soy'] },
  { id: 'veg-51', name: 'Veg Manchurian', price: 219, dietary: 'veg', category: 'Chinese & Asian Specials', allergens: ['Gluten', 'Soy'] },
  { id: 'veg-52', name: 'Honey Chilli Potato', price: 199, dietary: 'veg', category: 'Chinese & Asian Specials', allergens: ['Sesame', 'Soy'] },
  { id: 'veg-53', name: 'Veg Steamed Momos', price: 159, dietary: 'veg', category: 'Chinese & Asian Specials', allergens: ['Gluten'] },
  { id: 'veg-54', name: 'Crispy Fried Momos', price: 189, dietary: 'veg', category: 'Chinese & Asian Specials', allergens: ['Gluten'] },
  { id: 'veg-55', name: 'Tandoori Paneer Momos', price: 229, dietary: 'veg', category: 'Chinese & Asian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'veg-56', name: 'Veg Spring Rolls', price: 179, dietary: 'veg', category: 'Chinese & Asian Specials', allergens: ['Gluten', 'Soy'] },

  // Rice & Healthy Bowls (7)
  { id: 'veg-57', name: 'Mexican Burrito Bowl', price: 289, dietary: 'veg', category: 'Rice Bowls & Salads', allergens: ['Dairy'], customisable: true },
  { id: 'veg-58', name: 'Paneer Tikka Rice Bowl', price: 269, dietary: 'veg', category: 'Rice Bowls & Salads', allergens: ['Dairy'] },
  { id: 'veg-59', name: 'Teriyaki Tofu Bowl', price: 299, dietary: 'veg', category: 'Rice Bowls & Salads', allergens: ['Soy', 'Sesame'] },
  { id: 'veg-60', name: 'Mediterranean Hummus Bowl', price: 289, dietary: 'veg', category: 'Rice Bowls & Salads', allergens: ['Sesame', 'Gluten'] },
  { id: 'veg-61', name: 'Greek Veg Salad', price: 229, dietary: 'veg', category: 'Rice Bowls & Salads', allergens: ['Dairy'] },
  { id: 'veg-62', name: 'Avocado Toast', price: 279, dietary: 'veg', category: 'Rice Bowls & Salads', allergens: ['Gluten', 'Sesame'] },
  { id: 'veg-63', name: 'Pesto Pasta Salad', price: 249, dietary: 'veg', category: 'Rice Bowls & Salads', allergens: ['Dairy', 'Gluten', 'Nuts'] },

  // Signature Specials (4)
  {
    id: 'veg-64',
    name: 'Bloom Loaded Fries',
    price: 249,
    dietary: 'veg',
    category: 'Signature Specials',
    description: 'Crispy fries with melted cheese, sautéed seasonal vegetables, and our signature house sauces.',
    isSignature: true,
    allergens: ['Dairy'],
    image: '/src/assets/images/signature_sharing_platter_1797405574409.jpg',
  },
  {
    id: 'veg-65',
    name: 'Pink Bloom Pasta',
    price: 289,
    dietary: 'veg',
    category: 'Signature Specials',
    description: 'Silky creamy pink blush sauce pasta tossed with garden vegetables, fresh basil, and herbs.',
    isSignature: true,
    allergens: ['Dairy', 'Gluten'],
    image: '/src/assets/images/signature_pink_pasta_1797405574288.jpg',
  },
  {
    id: 'veg-66',
    name: 'Seoul Bowl',
    price: 299,
    dietary: 'veg',
    category: 'Signature Specials',
    description: 'Spicy Korean-style ramen noodles layered with crisp vegetables, sesame, and melted golden cheese.',
    isSignature: true,
    allergens: ['Dairy', 'Gluten', 'Soy', 'Sesame'],
    image: '/src/assets/images/signature_seoul_bowl_1797405572752.jpg',
  },
  {
    id: 'veg-67',
    name: 'The Bloom Sharing Platter',
    price: 499,
    dietary: 'veg',
    category: 'Signature Specials',
    description: 'Our crowd-favourite table board stacked with loaded fries, nachos, steamed momos, and mozzarella cheese sticks.',
    isSignature: true,
    allergens: ['Dairy', 'Gluten'],
    image: '/src/assets/images/signature_sharing_platter_1797405574409.jpg',
  },

  // ==========================================
  // NON-VEGETARIAN MENU (60 Dishes)
  // ==========================================
  // Starters & Small Bites (8)
  { id: 'nv-1', name: 'Chicken Popcorn', price: 199, dietary: 'non-veg', category: 'Starters & Small Bites', allergens: ['Gluten'] },
  { id: 'nv-2', name: 'Crispy Chicken Strips', price: 229, dietary: 'non-veg', category: 'Starters & Small Bites', allergens: ['Gluten'] },
  { id: 'nv-3', name: 'Peri-Peri Chicken Wings', price: 249, dietary: 'non-veg', category: 'Starters & Small Bites', customisable: true },
  { id: 'nv-4', name: 'BBQ Chicken Wings', price: 269, dietary: 'non-veg', category: 'Starters & Small Bites', allergens: ['Soy'] },
  { id: 'nv-5', name: 'Chicken Loaded Fries', price: 249, dietary: 'non-veg', category: 'Starters & Small Bites', allergens: ['Dairy'] },
  { id: 'nv-6', name: 'Chicken Loaded Nachos', price: 269, dietary: 'non-veg', category: 'Starters & Small Bites', allergens: ['Dairy'] },
  { id: 'nv-7', name: 'Chicken Cheese Balls', price: 219, dietary: 'non-veg', category: 'Starters & Small Bites', allergens: ['Dairy', 'Gluten'] },
  { id: 'nv-8', name: 'Fish Fingers', price: 289, dietary: 'non-veg', category: 'Starters & Small Bites', allergens: ['Fish', 'Gluten'] },

  // Burgers & Sandwiches (8)
  { id: 'nv-9', name: 'Classic Chicken Burger', price: 199, dietary: 'non-veg', category: 'Burgers & Sandwiches', allergens: ['Gluten'], customisable: true },
  { id: 'nv-10', name: 'Crispy Chicken Burger', price: 229, dietary: 'non-veg', category: 'Burgers & Sandwiches', allergens: ['Gluten'] },
  { id: 'nv-11', name: 'Korean Spicy Chicken Burger', price: 269, dietary: 'non-veg', category: 'Burgers & Sandwiches', allergens: ['Gluten', 'Soy', 'Sesame'] },
  { id: 'nv-12', name: 'BBQ Chicken Burger', price: 279, dietary: 'non-veg', category: 'Burgers & Sandwiches', allergens: ['Gluten', 'Soy'] },
  { id: 'nv-13', name: 'Double Chicken Cheese Burger', price: 329, dietary: 'non-veg', category: 'Burgers & Sandwiches', allergens: ['Dairy', 'Gluten'] },
  { id: 'nv-14', name: 'Grilled Chicken Sandwich', price: 219, dietary: 'non-veg', category: 'Burgers & Sandwiches', allergens: ['Dairy', 'Gluten'] },
  { id: 'nv-15', name: 'Chicken Tikka Sandwich', price: 239, dietary: 'non-veg', category: 'Burgers & Sandwiches', allergens: ['Dairy', 'Gluten'] },
  { id: 'nv-16', name: 'Chicken Club Sandwich', price: 289, dietary: 'non-veg', category: 'Burgers & Sandwiches', allergens: ['Dairy', 'Egg', 'Gluten'] },

  // Wraps & Tacos (6)
  { id: 'nv-17', name: 'Chicken Tikka Wrap', price: 229, dietary: 'non-veg', category: 'Wraps & Tacos', allergens: ['Dairy', 'Gluten'] },
  { id: 'nv-18', name: 'Crispy Chicken Wrap', price: 219, dietary: 'non-veg', category: 'Wraps & Tacos', allergens: ['Gluten'] },
  { id: 'nv-19', name: 'Mexican Chicken Wrap', price: 249, dietary: 'non-veg', category: 'Wraps & Tacos', allergens: ['Gluten'] },
  { id: 'nv-20', name: 'BBQ Chicken Wrap', price: 259, dietary: 'non-veg', category: 'Wraps & Tacos', allergens: ['Gluten', 'Soy'] },
  { id: 'nv-21', name: 'Spicy Chicken Tacos', price: 279, dietary: 'non-veg', category: 'Wraps & Tacos', allergens: ['Dairy'] },
  { id: 'nv-22', name: 'Chicken Quesadilla', price: 289, dietary: 'non-veg', category: 'Wraps & Tacos', allergens: ['Dairy', 'Gluten'] },

  // Italian Specials (9)
  { id: 'nv-23', name: 'Chicken Tikka Pizza', price: 349, dietary: 'non-veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'nv-24', name: 'BBQ Chicken Pizza', price: 379, dietary: 'non-veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'nv-25', name: 'Chicken Pepperoni Pizza', price: 399, dietary: 'non-veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'nv-26', name: 'Peri-Peri Chicken Pizza', price: 369, dietary: 'non-veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'nv-27', name: 'Chicken White Sauce Pasta', price: 299, dietary: 'non-veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'nv-28', name: 'Chicken Red Sauce Pasta', price: 279, dietary: 'non-veg', category: 'Italian Specials', allergens: ['Gluten'] },
  { id: 'nv-29', name: 'Chicken Pink Sauce Pasta', price: 319, dietary: 'non-veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'nv-30', name: 'Chicken Pesto Pasta', price: 329, dietary: 'non-veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten', 'Nuts'] },
  { id: 'nv-31', name: 'Chicken Mac & Cheese', price: 349, dietary: 'non-veg', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },

  // Korean Specials (7)
  { id: 'nv-32', name: 'Korean Spicy Chicken Ramen', price: 299, dietary: 'non-veg', category: 'Korean Specials', allergens: ['Gluten', 'Soy', 'Sesame'] },
  { id: 'nv-33', name: 'Korean Chicken Cheese Ramen', price: 329, dietary: 'non-veg', category: 'Korean Specials', allergens: ['Dairy', 'Gluten', 'Soy'] },
  { id: 'nv-34', name: 'Korean Fried Chicken', price: 299, dietary: 'non-veg', category: 'Korean Specials', allergens: ['Gluten', 'Soy', 'Sesame'] },
  { id: 'nv-35', name: 'Honey Garlic Chicken', price: 319, dietary: 'non-veg', category: 'Korean Specials', allergens: ['Gluten', 'Soy', 'Sesame'] },
  { id: 'nv-36', name: 'Chicken Corn Dog', price: 249, dietary: 'non-veg', category: 'Korean Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'nv-37', name: 'Chicken Tteokbokki', price: 329, dietary: 'non-veg', category: 'Korean Specials', allergens: ['Soy', 'Sesame'] },
  { id: 'nv-38', name: 'Korean Chicken Rice Bowl', price: 329, dietary: 'non-veg', category: 'Korean Specials', allergens: ['Soy', 'Sesame'] },

  // Chinese & Asian Specials (12)
  { id: 'nv-39', name: 'Chicken Hakka Noodles', price: 249, dietary: 'non-veg', category: 'Chinese & Asian Specials', allergens: ['Gluten', 'Soy'] },
  { id: 'nv-40', name: 'Chicken Schezwan Noodles', price: 269, dietary: 'non-veg', category: 'Chinese & Asian Specials', allergens: ['Gluten', 'Soy'] },
  { id: 'nv-41', name: 'Chicken Chilli Garlic Noodles', price: 279, dietary: 'non-veg', category: 'Chinese & Asian Specials', allergens: ['Gluten', 'Soy'] },
  { id: 'nv-42', name: 'Chicken Fried Rice', price: 249, dietary: 'non-veg', category: 'Chinese & Asian Specials', allergens: ['Soy', 'Egg'] },
  { id: 'nv-43', name: 'Chicken Schezwan Fried Rice', price: 269, dietary: 'non-veg', category: 'Chinese & Asian Specials', allergens: ['Soy', 'Egg'] },
  { id: 'nv-44', name: 'Chicken Chilli', price: 289, dietary: 'non-veg', category: 'Chinese & Asian Specials', allergens: ['Soy'] },
  { id: 'nv-45', name: 'Chicken Manchurian', price: 279, dietary: 'non-veg', category: 'Chinese & Asian Specials', allergens: ['Gluten', 'Soy'] },
  { id: 'nv-46', name: 'Steamed Chicken Momos', price: 189, dietary: 'non-veg', category: 'Chinese & Asian Specials', allergens: ['Gluten'] },
  { id: 'nv-47', name: 'Fried Chicken Momos', price: 219, dietary: 'non-veg', category: 'Chinese & Asian Specials', allergens: ['Gluten'] },
  { id: 'nv-48', name: 'Tandoori Chicken Momos', price: 259, dietary: 'non-veg', category: 'Chinese & Asian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'nv-49', name: 'Chicken Spring Rolls', price: 229, dietary: 'non-veg', category: 'Chinese & Asian Specials', allergens: ['Gluten', 'Soy'] },
  { id: 'nv-50', name: 'Prawn Fried Rice', price: 349, dietary: 'non-veg', category: 'Chinese & Asian Specials', allergens: ['Shellfish', 'Soy', 'Egg'] },

  // Rice Bowls & Salads (6)
  { id: 'nv-51', name: 'Chicken Burrito Bowl', price: 329, dietary: 'non-veg', category: 'Rice Bowls & Salads', allergens: ['Dairy'] },
  { id: 'nv-52', name: 'Chicken Tikka Rice Bowl', price: 299, dietary: 'non-veg', category: 'Rice Bowls & Salads', allergens: ['Dairy'] },
  { id: 'nv-53', name: 'Teriyaki Chicken Bowl', price: 329, dietary: 'non-veg', category: 'Rice Bowls & Salads', allergens: ['Soy', 'Sesame'] },
  { id: 'nv-54', name: 'Grilled Chicken Salad', price: 289, dietary: 'non-veg', category: 'Rice Bowls & Salads' },
  { id: 'nv-55', name: 'Chicken Caesar Salad', price: 299, dietary: 'non-veg', category: 'Rice Bowls & Salads', allergens: ['Dairy', 'Gluten'] },
  { id: 'nv-56', name: 'BBQ Chicken Rice Bowl', price: 319, dietary: 'non-veg', category: 'Rice Bowls & Salads', allergens: ['Soy'] },

  // Signature Specials (4)
  {
    id: 'nv-57',
    name: 'Bloom Chicken Loaded Fries',
    price: 299,
    dietary: 'non-veg',
    category: 'Signature Specials',
    description: 'Golden fries loaded with tender spiced chicken bites, melted cheese, and signature café sauces.',
    isSignature: true,
    allergens: ['Dairy'],
    image: '/src/assets/images/signature_sharing_platter_1797405574409.jpg',
  },
  {
    id: 'nv-58',
    name: 'Pink Bloom Chicken Pasta',
    price: 349,
    dietary: 'non-veg',
    category: 'Signature Specials',
    description: 'Creamy pink blush sauce pasta topped with herb-grilled chicken and Italian seasonings.',
    isSignature: true,
    allergens: ['Dairy', 'Gluten'],
    image: '/src/assets/images/signature_pink_pasta_1797405574288.jpg',
  },
  {
    id: 'nv-59',
    name: 'Seoul Chicken Bowl',
    price: 369,
    dietary: 'non-veg',
    category: 'Signature Specials',
    description: 'Korean-style spicy chicken noodles finished with toasted sesame and bubbly melted cheese.',
    isSignature: true,
    allergens: ['Dairy', 'Gluten', 'Soy', 'Sesame'],
    image: '/src/assets/images/signature_seoul_bowl_1797405572752.jpg',
  },
  {
    id: 'nv-60',
    name: 'Bloom Chicken Sharing Platter',
    price: 599,
    dietary: 'non-veg',
    category: 'Signature Specials',
    description: 'Built for the whole table: smoky chicken wings, crispy strips, steamed chicken momos, and fries.',
    isSignature: true,
    allergens: ['Dairy', 'Gluten'],
    image: '/src/assets/images/signature_sharing_platter_1797405574409.jpg',
  },

  // ==========================================
  // JAIN MENU (51 Dishes)
  // Prepared without onion, garlic, potatoes, root vegetables or eggs
  // ==========================================
  // Starters & Small Bites (6)
  { id: 'jain-1', name: 'Classic Banana Chips', price: 119, dietary: 'jain', category: 'Starters & Small Bites', customisable: true },
  { id: 'jain-2', name: 'Spicy Banana Chips', price: 149, dietary: 'jain', category: 'Starters & Small Bites', customisable: true },
  { id: 'jain-3', name: 'Jain Loaded Nachos', price: 199, dietary: 'jain', category: 'Starters & Small Bites', allergens: ['Dairy'], customisable: true },
  { id: 'jain-4', name: 'Jain Crispy Corn', price: 169, dietary: 'jain', category: 'Starters & Small Bites', customisable: true },
  { id: 'jain-5', name: 'Paneer Popcorn', price: 199, dietary: 'jain', category: 'Starters & Small Bites', allergens: ['Dairy', 'Gluten'] },
  { id: 'jain-6', name: 'Capsicum Cheese Toast', price: 149, dietary: 'jain', category: 'Starters & Small Bites', allergens: ['Dairy', 'Gluten'] },

  // Burgers & Sandwiches (6)
  { id: 'jain-7', name: 'Jain Classic Burger', price: 159, dietary: 'jain', category: 'Burgers & Sandwiches', allergens: ['Gluten'], customisable: true },
  { id: 'jain-8', name: 'Jain Paneer Burger', price: 199, dietary: 'jain', category: 'Burgers & Sandwiches', allergens: ['Dairy', 'Gluten'] },
  { id: 'jain-9', name: 'Corn & Cheese Sandwich', price: 179, dietary: 'jain', category: 'Burgers & Sandwiches', allergens: ['Dairy', 'Gluten'] },
  { id: 'jain-10', name: 'Paneer Cheese Sandwich', price: 199, dietary: 'jain', category: 'Burgers & Sandwiches', allergens: ['Dairy', 'Gluten'] },
  { id: 'jain-11', name: 'Jain Grilled Sandwich', price: 169, dietary: 'jain', category: 'Burgers & Sandwiches', allergens: ['Dairy', 'Gluten'] },
  { id: 'jain-12', name: 'Basil Cheese Sandwich', price: 229, dietary: 'jain', category: 'Burgers & Sandwiches', allergens: ['Dairy', 'Gluten'] },

  // Wraps & Tacos (6)
  { id: 'jain-13', name: 'Jain Paneer Wrap', price: 189, dietary: 'jain', category: 'Wraps & Tacos', allergens: ['Dairy', 'Gluten'] },
  { id: 'jain-14', name: 'Cheesy Corn Wrap', price: 179, dietary: 'jain', category: 'Wraps & Tacos', allergens: ['Dairy', 'Gluten'] },
  { id: 'jain-15', name: 'Jain Crispy Wrap', price: 179, dietary: 'jain', category: 'Wraps & Tacos', allergens: ['Gluten'] },
  { id: 'jain-16', name: 'Jain Mexican Tacos', price: 219, dietary: 'jain', category: 'Wraps & Tacos', allergens: ['Dairy'] },
  { id: 'jain-17', name: 'Paneer Tacos', price: 249, dietary: 'jain', category: 'Wraps & Tacos', allergens: ['Dairy'] },
  { id: 'jain-18', name: 'Jain Quesadilla', price: 229, dietary: 'jain', category: 'Wraps & Tacos', allergens: ['Dairy', 'Gluten'] },

  // Italian Specials (8)
  { id: 'jain-19', name: 'Jain Margherita Pizza', price: 249, dietary: 'jain', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'jain-20', name: 'Corn & Capsicum Pizza', price: 299, dietary: 'jain', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'jain-21', name: 'Jain Paneer Pizza', price: 329, dietary: 'jain', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'jain-22', name: 'Jain White Sauce Pasta', price: 249, dietary: 'jain', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'jain-23', name: 'Jain Red Sauce Pasta', price: 229, dietary: 'jain', category: 'Italian Specials', allergens: ['Gluten'] },
  { id: 'jain-24', name: 'Jain Pink Sauce Pasta', price: 269, dietary: 'jain', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'jain-25', name: 'Jain Pesto Pasta', price: 289, dietary: 'jain', category: 'Italian Specials', allergens: ['Dairy', 'Gluten', 'Nuts'] },
  { id: 'jain-26', name: 'Jain Mac & Cheese', price: 299, dietary: 'jain', category: 'Italian Specials', allergens: ['Dairy', 'Gluten'] },

  // Korean Specials (6)
  { id: 'jain-27', name: 'Jain-Style Spicy Ramen', price: 249, dietary: 'jain', category: 'Korean Specials', allergens: ['Gluten', 'Soy', 'Sesame'] },
  { id: 'jain-28', name: 'Jain-Style Cheese Ramen', price: 279, dietary: 'jain', category: 'Korean Specials', allergens: ['Dairy', 'Gluten', 'Soy'] },
  { id: 'jain-29', name: 'Jain-Style Tteokbokki', price: 289, dietary: 'jain', category: 'Korean Specials', allergens: ['Soy', 'Sesame'] },
  { id: 'jain-30', name: 'Jain Cheese Corn Dog', price: 199, dietary: 'jain', category: 'Korean Specials', allergens: ['Dairy', 'Gluten'] },
  { id: 'jain-31', name: 'Jain Korean Rice Bowl', price: 279, dietary: 'jain', category: 'Korean Specials', allergens: ['Soy', 'Sesame'] },
  { id: 'jain-32', name: 'Jain Cream Cheese Bun', price: 189, dietary: 'jain', category: 'Korean Specials', allergens: ['Dairy', 'Gluten'] },

  // Chinese & Asian Specials (9)
  { id: 'jain-33', name: 'Jain Hakka Noodles', price: 199, dietary: 'jain', category: 'Chinese & Asian Specials', allergens: ['Gluten', 'Soy'] },
  { id: 'jain-34', name: 'Jain Schezwan Noodles', price: 219, dietary: 'jain', category: 'Chinese & Asian Specials', allergens: ['Gluten', 'Soy'] },
  { id: 'jain-35', name: 'Jain Fried Rice', price: 189, dietary: 'jain', category: 'Chinese & Asian Specials', allergens: ['Soy'] },
  { id: 'jain-36', name: 'Jain Schezwan Rice', price: 219, dietary: 'jain', category: 'Chinese & Asian Specials', allergens: ['Soy'] },
  { id: 'jain-37', name: 'Jain Paneer Chilli', price: 249, dietary: 'jain', category: 'Chinese & Asian Specials', allergens: ['Dairy', 'Soy'] },
  { id: 'jain-38', name: 'Jain Manchurian', price: 219, dietary: 'jain', category: 'Chinese & Asian Specials', allergens: ['Gluten', 'Soy'] },
  { id: 'jain-39', name: 'Jain Steamed Momos', price: 159, dietary: 'jain', category: 'Chinese & Asian Specials', allergens: ['Gluten'] },
  { id: 'jain-40', name: 'Jain Fried Momos', price: 189, dietary: 'jain', category: 'Chinese & Asian Specials', allergens: ['Gluten'] },
  { id: 'jain-41', name: 'Jain Spring Rolls', price: 179, dietary: 'jain', category: 'Chinese & Asian Specials', allergens: ['Gluten', 'Soy'] },

  // Rice Bowls & Salads (6)
  { id: 'jain-42', name: 'Jain Mexican Bowl', price: 289, dietary: 'jain', category: 'Rice Bowls & Salads', allergens: ['Dairy'] },
  { id: 'jain-43', name: 'Jain Paneer Bowl', price: 269, dietary: 'jain', category: 'Rice Bowls & Salads', allergens: ['Dairy'] },
  { id: 'jain-44', name: 'Jain Tofu Bowl', price: 299, dietary: 'jain', category: 'Rice Bowls & Salads', allergens: ['Soy', 'Sesame'] },
  { id: 'jain-45', name: 'Jain Fresh Salad', price: 229, dietary: 'jain', category: 'Rice Bowls & Salads' },
  { id: 'jain-46', name: 'Avocado Toast', price: 279, dietary: 'jain', category: 'Rice Bowls & Salads', allergens: ['Gluten', 'Sesame'] },
  { id: 'jain-47', name: 'Jain Pesto Pasta Salad', price: 249, dietary: 'jain', category: 'Rice Bowls & Salads', allergens: ['Dairy', 'Gluten', 'Nuts'] },

  // Jain Signature Specials (4)
  {
    id: 'jain-48',
    name: 'Bloom Jain Loaded Chips',
    price: 249,
    dietary: 'jain',
    category: 'Signature Specials',
    description: 'Crisp raw banana chips layered with melted cheese and signature Jain-friendly sauces.',
    isSignature: true,
    allergens: ['Dairy'],
    image: '/src/assets/images/signature_sharing_platter_1797405574409.jpg',
  },
  {
    id: 'jain-49',
    name: 'Jain Pink Bloom Pasta',
    price: 289,
    dietary: 'jain',
    category: 'Signature Specials',
    description: 'Creamy onion- and garlic-free pink sauce pasta finished with aromatic basil and cheddar.',
    isSignature: true,
    allergens: ['Dairy', 'Gluten'],
    image: '/src/assets/images/signature_pink_pasta_1797405574288.jpg',
  },
  {
    id: 'jain-50',
    name: 'Jain Seoul Bowl',
    price: 299,
    dietary: 'jain',
    category: 'Signature Specials',
    description: 'Korean-inspired noodles tossed with customised Jain-friendly seasoning and melted cheese.',
    isSignature: true,
    allergens: ['Dairy', 'Gluten', 'Soy', 'Sesame'],
    image: '/src/assets/images/signature_seoul_bowl_1797405572752.jpg',
  },
  {
    id: 'jain-51',
    name: 'Jain Bloom Sharing Platter',
    price: 499,
    dietary: 'jain',
    category: 'Signature Specials',
    description: 'Party-ready Jain platter featuring crisp banana chips, nachos, paneer momos, and paneer popcorn.',
    isSignature: true,
    allergens: ['Dairy', 'Gluten'],
    image: '/src/assets/images/signature_sharing_platter_1797405574409.jpg',
  },
];
