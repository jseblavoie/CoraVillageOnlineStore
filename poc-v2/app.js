// Cora Village Online Store — Interactive POC
const FREE_SHIPPING_THRESHOLD = 75;
const STANDARD_SHIPPING = 9.95;

const PRODUCTS = [
  {
    id: 'coffee-mug',
    category: 'merch',
    price: 18.95,
    image: 'images/coffee-mug.jpg',
    badge: { type: 'bestseller', en: 'Bestseller', fr: 'Populaire' },
    name: { en: 'Cora Classic Coffee Mug', fr: 'Tasse à café classique Cora' },
    desc: {
      en: 'Glossy 14 oz cream stoneware mug with a sunny Cora yellow handle, interior glaze, and rising sun emblem.',
      fr: 'Tasse en grès crème 14 oz avec anse et intérieur jaune soleil Cora, ornée du logo soleil levant.'
    },
    highlights: {
      en: ['14 oz (415 ml) durable ceramic', 'Dishwasher & microwave safe', 'Signature Cora yellow interior'],
      fr: ['Céramique durable 14 oz (415 ml)', 'Va au lave-vaisselle et micro-ondes', 'Intérieur jaune soleil signature']
    },
    variants: {
      label: { en: 'Finish', fr: 'Fini' },
      options: ['Sunny Yellow Interior', 'All-Cream Classic']
    }
  },
  {
    id: 'travel-mug',
    category: 'merch',
    price: 32.95,
    image: 'images/travel-mug.jpg',
    badge: { type: 'new', en: 'New', fr: 'Nouveau' },
    name: { en: 'Cora Insulated Travel Mug', fr: 'Tasse de voyage isotherme Cora' },
    desc: {
      en: 'Double-wall vacuum insulated 16 oz stainless steel tumbler with spill-resistant lid and warm Cora sun logo.',
      fr: 'Gobelet isotherme 16 oz en acier inoxydable à double paroi avec couvercle anti-éclaboussures et logo Cora.'
    },
    highlights: {
      en: ['Keeps coffee hot up to 6 hours', 'Fits standard car cup holders', 'BPA-free spill-resistant lid'],
      fr: ['Garde le café chaud jusqu’à 6 h', 'Compatible avec les porte-gobelets', 'Couvercle sans BPA anti-fuite']
    },
    variants: {
      label: { en: 'Size', fr: 'Format' },
      options: ['16 oz', '20 oz']
    }
  },
  {
    id: 'apron',
    category: 'merch',
    price: 38.95,
    image: 'images/apron.jpg',
    badge: { type: 'bestseller', en: 'Fan Favourite', fr: 'Coup de cœur' },
    name: { en: 'Cora Signature Canvas Apron', fr: 'Tablier en toile signature Cora' },
    desc: {
      en: 'Heavyweight sunny yellow cotton canvas kitchen apron with espresso straps, deep pockets, and embroidered Cora logo.',
      fr: 'Tablier de cuisine en toile de coton jaune soleil avec sangles espresso, grandes poches et logo Cora brodé.'
    },
    highlights: {
      en: ['100% heavy cotton canvas', 'Adjustable neck & waist straps', 'Two roomy front utensil pockets'],
      fr: ['Toile de coton épaisse 100 %', 'Sangles ajustables au cou et à la taille', 'Deux poches avant pratiques']
    },
    variants: {
      label: { en: 'Fit', fr: 'Taille' },
      options: ['One Size (Adjustable)']
    }
  },
  {
    id: 'cora-bag',
    category: 'merch',
    price: 22.95,
    image: 'images/cora-bag.jpg',
    badge: null,
    name: { en: 'Cora Everyday Canvas Bag', fr: 'Sac fourre-tout en toile Cora' },
    desc: {
      en: 'Reusable natural heavy-cotton tote bag with sunny yellow woven handles — perfect for farmers’ markets and brunch runs.',
      fr: 'Sac réutilisable en coton naturel épais avec poignées jaune soleil — idéal pour le marché et les sorties.'
    },
    highlights: {
      en: ['12 oz eco-friendly cotton canvas', 'Reinforced yellow shoulder straps', 'Gusseted bottom for extra space'],
      fr: ['Toile de coton écologique 12 oz', 'Poignées jaunes renforcées', 'Fond large pour plus d’espace']
    },
    variants: null
  },
  {
    id: 'sweatshirt',
    category: 'merch',
    price: 58.95,
    image: 'images/sweatshirt.jpg',
    badge: { type: 'new', en: 'Cozy Pick', fr: 'Confort' },
    name: { en: 'Cora Village Crewneck Sweatshirt', fr: 'Coton ouaté Cora Village' },
    desc: {
      en: 'Ultra-soft brushed fleece crewneck in warm heather cream with a subtle embroidered golden Cora sun on the chest.',
      fr: 'Coton ouaté ultra-doux crème chiné avec logo soleil Cora brodé délicatement sur la poitrine.'
    },
    highlights: {
      en: ['80% ring-spun cotton / 20% poly fleece', 'Unisex relaxed Sunday-morning fit', 'Embroidered sun & wordmark'],
      fr: ['80 % coton filé / 20 % molleton', 'Coupe unisexe décontractée', 'Logo soleil brodé haute qualité']
    },
    variants: {
      label: { en: 'Size', fr: 'Taille' },
      options: ['S', 'M', 'L', 'XL', 'XXL']
    }
  },
  {
    id: 'cora-hat',
    category: 'merch',
    price: 26.95,
    image: 'images/cora-hat.jpg',
    badge: null,
    name: { en: 'Cora Embroidered Sun Hat', fr: 'Casquette brodée Soleil Cora' },
    desc: {
      en: 'Classic unstructured brushed-cotton cap featuring our bright golden sun and Cora logo embroidered on the front.',
      fr: 'Casquette classique en coton brossé avec notre soleil doré et le logo Cora brodés à l’avant.'
    },
    highlights: {
      en: ['100% washed cotton twill', 'Brass buckle adjustable back strap', 'High-stitch golden embroidery'],
      fr: ['Sergé de coton lavé 100 %', 'Boucle ajustable en laiton', 'Broderie dorée de précision']
    },
    variants: {
      label: { en: 'Color', fr: 'Couleur' },
      options: ['Espresso Brown', 'Warm Cream']
    }
  },
  {
    id: 'pancake-utensils',
    category: 'kitchen',
    price: 34.95,
    image: 'images/pancake-utensils.jpg',
    badge: { type: 'bestseller', en: 'Kitchen Hit', fr: 'Essentiel' },
    name: { en: 'Pancake & Crepe Utensil Set', fr: 'Ensemble d’ustensiles à crêpes' },
    desc: {
      en: '4-piece breakfast prep kit with wide slotted turner, balloon whisk, batter ladle, and spreader in beechwood & sunny silicone.',
      fr: 'Ensemble de 4 pièces en bois de hêtre et silicone jaune soleil : spatule large, fouet, louche à pâte et tartineur.'
    },
    highlights: {
      en: ['Heat-resistant food-grade silicone (450°F)', 'Safe for non-stick pancake griddles', 'Smooth natural beechwood handles'],
      fr: ['Silicone alimentaire résistant à 450°F', 'Sécuritaire pour poêles antiadhésives', 'Manches en bois de hêtre naturel']
    },
    variants: null
  },
  {
    id: 'acacia-board',
    category: 'kitchen',
    price: 42.95,
    image: 'images/acacia-board.svg',
    badge: { type: 'partner', en: 'JS Gourmet', fr: 'JS Gourmet' },
    name: { en: 'JS Gourmet Acacia Wood Serving Board', fr: 'Planche de service en bois d’acacia JS Gourmet' },
    desc: {
      en: 'Hand-finished acacia wood paddle board — stunning for weekend brunch boards, fresh fruit spreads, waffles, and crepes.',
      fr: 'Planche en bois d’acacia naturel fini à la main — magnifique pour servir vos brunchs, fruits frais, gaufres et crêpes.'
    },
    highlights: {
      en: ['Sustainably sourced rich acacia wood', 'Ergonomic paddle handle with hanging loop', 'Naturally moisture-resistant grain'],
      fr: ['Bois d’acacia riche et durable', 'Poignée ergonomique avec cordon', 'Grain naturel résistant à l’humidité']
    },
    variants: null
  },
  {
    id: 'maple-gift-set',
    category: 'gourmet',
    price: 44.95,
    image: 'images/maple-gift-set.jpg',
    badge: null,
    name: { en: 'Canadian Maple Syrup Gift Set', fr: 'Coffret cadeau Sirop d’érable canadien' },
    desc: {
      en: 'Pure Quebec amber maple syrup in a maple-leaf glass bottle paired with creamy maple butter and a wooden dipper.',
      fr: 'Sirop d’érable ambré pur du Québec en bouteille feuille d’érable, accompagné de beurre d’érable et d’une cuillère en bois.'
    },
    highlights: {
      en: ['100% Pure Canada Grade A Amber', 'Includes artisanal maple butter jar', 'Gift-boxed with golden Cora ribbon'],
      fr: ['100 % pur Québec catégorie A ambré', 'Inclut un pot de beurre d’érable artisanal', 'Boîte cadeau avec ruban doré']
    },
    variants: null
  },
  {
    id: 'escuminac-trio',
    category: 'gourmet',
    price: 54.95,
    image: 'images/escuminac-trio.jpg',
    badge: { type: 'partner', en: 'Escuminac', fr: 'Escuminac' },
    name: { en: 'Escuminac Classic Maple Syrup Trio Gift Box', fr: 'Coffret Trio Sirop d’érable Classique Escuminac' },
    desc: {
      en: 'Single-estate organic Quebec maple syrup tasting flight featuring Extra Rare Golden, Great Harvest Amber, and Late Harvest Dark.',
      fr: 'Trio dégustation de sirop d’érable biologique de la Gaspésie : Doré Extra Rare, Ambré Grande Récolte et Foncé Récolte Tardive.'
    },
    highlights: {
      en: ['3 × 200 ml glass tasting bottles', 'Certified Organic • Single-Forest Quebec', 'Upscale charcoal & gold gift box'],
      fr: ['3 bouteilles en verre de 200 ml', 'Certifié biologique • Érablière unique', 'Coffret de présentation haut de gamme']
    },
    variants: null
  },
  {
    id: 'premium-breakfast-box',
    category: 'gourmet',
    price: 89.95,
    image: 'images/premium-breakfast-box.jpg',
    badge: { type: 'bestseller', en: 'Best Value', fr: 'Meilleur choix' },
    name: { en: 'Premium Breakfast Gift Box', fr: 'Boîte cadeau Déjeuner Prestige' },
    desc: {
      en: 'Our flagship Cora morning experience: buttermilk pancake mix, Quebec maple syrup, raspberry jam, morning roast coffee, and a Cora mug.',
      fr: 'Notre coffret vedette : mélange à crêpes, sirop d’érable du Québec, confiture de framboises, café matinal et tasse Cora.'
    },
    highlights: {
      en: ['5 full-size gourmet & merch items', 'Includes 1 Cora Classic Coffee Mug', 'Qualifies immediately for Free Shipping'],
      fr: ['5 produits gastronomiques et souvenirs', 'Inclut 1 tasse à café classique Cora', 'Admissible à la livraison gratuite']
    },
    variants: null
  },
  {
    id: 'winter-holiday-box',
    category: 'seasonal',
    price: 79.95,
    image: 'images/winter-holiday-box.svg',
    badge: { type: 'seasonal', en: 'Holiday Edition', fr: 'Édition Fêtes' },
    name: { en: 'Winter Breakfast Gift Box by Foodiepages', fr: 'Coffret Déjeuner d’Hiver par Foodiepages' },
    desc: {
      en: 'Limited-edition seasonal collection featuring artisan waffle & pancake mix, spiced holiday maple syrup, cozy winter cocoa, and preserves.',
      fr: 'Collection saisonnière limitée : mélange à gaufres et crêpes, sirop d’érable épicé des Fêtes, chocolat chaud et confiture.'
    },
    highlights: {
      en: ['Curated with Canadian artisans by Foodiepages', 'Festive holiday ribbon & gift note option', 'Available for corporate bulk orders'],
      fr: ['Sélection d’artisans canadiens par Foodiepages', 'Ruban festif et carte personnalisée', 'Disponible pour cadeaux corporatifs']
    },
    variants: {
      label: { en: 'Gift Note', fr: 'Carte cadeau' },
      options: ['Holiday Greeting Card', 'No Card']
    }
  },
  {
    id: 'christmas-cozy-box',
    category: 'seasonal',
    price: 94.95,
    image: 'images/christmas-cozy-box.jpg',
    badge: { type: 'seasonal', en: 'Christmas Special', fr: 'Spécial Noël' },
    name: { en: 'Christmas Morning Cozy Gift Box', fr: 'Coffret Matin de Noël Douillet' },
    desc: {
      en: 'Festive charcoal presentation box with 2 matte mugs, buttermilk pancake mix, organic maple syrup, gourmet coffee, cinnamon chai candle, plaid towel & wooden spoon.',
      fr: 'Coffret festif charbon incluant 2 tasses mates, mélange à crêpes, sirop d’érable bio, café gastronomique, bougie chaï cannelle, linge à carreaux et cuillère en bois.'
    },
    highlights: {
      en: ['8 curated holiday breakfast essentials', 'Includes Cora Holiday Edition gift tag', 'Qualifies immediately for Free Shipping'],
      fr: ['8 essentiels déjeuner des Fêtes', 'Inclut l’étiquette cadeau Édition Fêtes Cora', 'Admissible à la livraison gratuite']
    },
    variants: {
      label: { en: 'Gift Note', fr: 'Carte cadeau' },
      options: ['Merry Christmas Card', 'Joyeux Noël Card', 'No Card']
    }
  },
  {
    id: 'christmas-sunshine-crate',
    category: 'seasonal',
    price: 109.95,
    compareAtPrice: 129.95,
    image: 'images/christmas-sunshine-crate.jpg',
    badge: { type: 'sale', en: 'On Sale • Save $20', fr: 'En solde • -20 $' },
    name: { en: 'Cora Christmas Sunshine Brunch Crate', fr: 'Caisse Brunch Soleil de Noël Cora' },
    desc: {
      en: 'Keepsake wooden crate filled with 2 sunny yellow Cora mugs, Quebec pure maple syrup, pancake mix pouch, fleur de sel chocolate sauce, salted caramel coffee & soy candle.',
      fr: 'Caisse en bois remplie de 2 tasses jaunes Cora, sirop d’érable pur du Québec, mélange à crêpes, sauce au chocolat fleur de sel, café caramel salé et bougie.'
    },
    highlights: {
      en: ['Reusable keepsake wooden brunch crate', 'Includes 2 sunny yellow Cora-branded mugs', 'Ideal for family & corporate Christmas gifting'],
      fr: ['Caisse en bois réutilisable', 'Inclut 2 tasses jaune soleil Cora', 'Idéal pour les cadeaux de Noël familiaux et corporatifs']
    },
    variants: {
      label: { en: 'Gift Note', fr: 'Carte cadeau' },
      options: ['Merry Christmas Card', 'Joyeux Noël Card', 'No Card']
    }
  },
  {
    id: 'gift-card',
    category: 'giftcards',
    price: 50.00,
    image: 'images/gift-card.jpg',
    badge: { type: 'new', en: 'Digital or Physical', fr: 'Numérique ou physique' },
    name: { en: 'Cora Gift Card', fr: 'Carte-cadeau Cora' },
    desc: {
      en: 'Give the gift of sunny mornings! Redeemable online at Cora Village or at any participating Cora Breakfast & Lunch restaurant.',
      fr: 'Offrez des matins ensoleillés! Valide en ligne sur Cora Village ou dans les restaurants Chez Cora participants.'
    },
    highlights: {
      en: ['Never expires • Zero fees', 'Instant email delivery or physical sleeve', 'Redeemable in-restaurant & online'],
      fr: ['N’expire jamais • Aucuns frais', 'Envoi courriel instantané ou pochette physique', 'Valide en restaurant et en ligne']
    },
    variants: {
      label: { en: 'Amount', fr: 'Montant' },
      options: ['$25 CAD', '$50 CAD', '$75 CAD', '$100 CAD'],
      prices: { '$25 CAD': 25, '$50 CAD': 50, '$75 CAD': 75, '$100 CAD': 100 }
    }
  }
];

const TRANSLATIONS = {
  en: {
    announcementPrefix: 'Free shipping across Canada on orders over',
    announcementHoliday: 'Holiday & Winter Gift Boxes are here!',
    brandSub: 'Online Store • POC',
    navShop: 'Shop All',
    navHolidays: 'Holidays & Gifts',
    navIdeas: 'More Ideas',
    navAbout: 'Concept',
    cartLabel: 'Cart',
    searchPlaceholder: 'Search mugs, maple, gifts...',
    heroPill: 'CORA VILLAGE • OFFICIAL ONLINE STORE CONCEPT',
    heroTitle: 'Bring the <span class="highlight">Art of Breakfast</span> Home',
    heroSubtitle: 'From signature Cora merchandise and everyday apparel to single-estate Quebec maple syrup and curated holiday gift crates — everything you love about Cora, thoughtfully delivered.',
    heroCtaPrimary: 'Explore Collection',
    heroCtaSecondary: 'Shop Holiday Offers',
    trustMaple: '100% Pure Canadian Maple',
    trustMerch: 'Official Branded Merch',
    trustGift: 'Ready-to-Gift Packaging',
    heroSaleBadge: 'ON SALE • SAVE $20',
    heroTagKicker: 'Featured Holiday Offer',
    heroTagTitle: 'Cora Christmas Sunshine Brunch Crate',
    catalogKicker: 'Cora Village Collection',
    catalogTitle: 'Morning Essentials & Curated Gifts',
    catAll: 'All Items',
    catMerch: 'Merch & Apparel',
    catKitchen: 'Kitchen & Serving',
    catGourmet: 'Maple & Gift Boxes',
    catSeasonal: 'Holidays & Seasonal',
    catGiftcards: 'Gift Cards',
    sortFeatured: 'Sort: Featured',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    quickView: 'Quick View',
    addToCart: '+ Add',
    addToCartFull: 'Add to Basket',
    spotlightTag: '❄️ Holidays & Seasonal Gifting',
    spotlightTitle: 'Cozy Winter Mornings, Wrapped & Ready to Gift',
    spotlightDesc: 'Pair our limited-edition Winter Breakfast Gift Box by Foodiepages with Escuminac’s single-estate Quebec maple syrup trio. Ideal for holiday family gifting and corporate thank-yous.',
    spotlightCta: 'Shop Gift Boxes',
    ideasKicker: 'Phase 2 Expansion Ideas',
    ideasTitle: 'More Product Ideas for Cora Village',
    idea1Title: 'Signature Crepe & Waffle Mix',
    idea1Desc: 'Bring Cora’s famous golden crepes home with a branded 750g gourmet dry mix pouch.',
    idea2Title: 'Sunny Morning Coffee Roast',
    idea2Desc: 'Whole bean or ground medium-roast coffee developed with a local Quebec roaster, ideal as a bundle with our mugs.',
    idea3Title: 'Fruit Compote & Jam Trio',
    idea3Desc: 'Small-batch strawberry, wild blueberry, and raspberry spreads celebrating Cora’s fruit-forward identity.',
    idea4Title: 'Kids "Mini-Chef" Apron Kit',
    idea4Desc: 'Matching child-sized sunny apron and mini whisk — a natural fit for Cora’s family audience.',
    idea5Title: 'Ceramic Maple Syrup Pitcher',
    idea5Desc: 'Matching drip-free ceramic pourer in Cora Yellow to pair with the JS Gourmet board & pancake set.',
    whyKicker: 'Why Launch Cora Village?',
    whyTitle: 'Built to Extend the Cora Brand',
    pillar1Title: 'Beyond the Restaurant Table',
    pillar1Desc: 'Turns loyal weekend breakfast guests into everyday brand ambassadors with wearable, giftable Cora essentials.',
    pillar2Title: 'Curated Canadian Partners',
    pillar2Desc: 'Combines high-margin Cora merch with trusted gourmet brands like Escuminac, JS Gourmet, and Foodiepages.',
    pillar3Title: 'Year-Round & Seasonal Revenue',
    pillar3Desc: 'Captures Mother’s Day, Father’s Day, Holiday, and corporate gifting peaks alongside digital Gift Cards.',
    footerTagline: 'Sunny mornings, Canadian maple, and thoughtful breakfast gifts — inspired by Chez Cora.',
    footerShop: 'Shop',
    footerInfo: 'Customer Care',
    footerShipping: 'Shipping Across Canada',
    footerCorporate: 'Corporate & Holiday Gifting',
    footerNewsTitle: 'Sunny Morning Club',
    footerNewsDesc: 'Get early access to seasonal gift boxes and new Cora Village drops.',
    footerNewsBtn: 'Join',
    cartDrawerTitle: 'Your Basket',
    subtotalLabel: 'Subtotal',
    shippingLabel: 'Shipping',
    totalLabel: 'Estimated Total',
    checkoutBtn: 'Proceed to Demo Checkout',
    emptyCart: 'Your breakfast basket is empty.',
    emptyCartSub: 'Add a mug, apron, or maple gift box to test the checkout flow!',
    freeShippingUnlocked: '🎉 You unlocked <strong>FREE shipping</strong> across Canada!',
    freeShippingAway: 'Add <strong>{amount}</strong> more for <strong>FREE shipping</strong>!',
    freeLabel: 'FREE',
    showingCount: 'Showing {count} items',
    noResults: 'No items matched your search. Try another keyword or clear filters.',
    addedToast: 'Added "{name}" to your basket!'
  },
  fr: {
    announcementPrefix: 'Livraison gratuite partout au Canada dès',
    announcementHoliday: 'Les coffrets des Fêtes et d’hiver sont arrivés!',
    brandSub: 'Boutique en ligne • POC',
    navShop: 'Boutique',
    navHolidays: 'Fêtes & Cadeaux',
    navIdeas: 'Plus d’idées',
    navAbout: 'Concept',
    cartLabel: 'Panier',
    searchPlaceholder: 'Rechercher tasses, érable, cadeaux...',
    heroPill: 'CORA VILLAGE • CONCEPT DE BOUTIQUE EN LIGNE',
    heroTitle: 'Invitez <span class="highlight">l’Art du Déjeuner</span> chez vous',
    heroSubtitle: 'Des articles souvenirs signature Cora au sirop d’érable pur du Québec et coffrets des Fêtes — tout ce que vous aimez de Chez Cora, livré avec soin.',
    heroCtaPrimary: 'Découvrir la collection',
    heroCtaSecondary: 'Offres des Fêtes',
    trustMaple: 'Sirop d’érable 100 % canadien',
    trustMerch: 'Articles officiels Cora',
    trustGift: 'Emballage prêt à offrir',
    heroSaleBadge: 'EN SOLDE • -20 $',
    heroTagKicker: 'Offre des Fêtes vedette',
    heroTagTitle: 'Caisse Brunch Soleil de Noël Cora',
    catalogKicker: 'Collection Cora Village',
    catalogTitle: 'Essentiels du matin et coffrets cadeaux',
    catAll: 'Tous les articles',
    catMerch: 'Vêtements & Tasses',
    catKitchen: 'Cuisine & Service',
    catGourmet: 'Érable & Coffrets',
    catSeasonal: 'Fêtes & Saisonnier',
    catGiftcards: 'Cartes-cadeaux',
    sortFeatured: 'Trier : Vedettes',
    sortPriceAsc: 'Prix : croissant',
    sortPriceDesc: 'Prix : décroissant',
    quickView: 'Aperçu',
    addToCart: '+ Ajouter',
    addToCartFull: 'Ajouter au panier',
    spotlightTag: '❄️ Cadeaux des Fêtes & Hiver',
    spotlightTitle: 'Matins d’hiver chaleureux, prêts à offrir',
    spotlightDesc: 'Associez notre Coffret Déjeuner d’Hiver par Foodiepages au trio de sirop d’érable biologique Escuminac. Idéal pour la famille et les cadeaux corporatifs.',
    spotlightCta: 'Voir les coffrets',
    ideasKicker: 'Idées pour la Phase 2',
    ideasTitle: 'Autres idées de produits pour Cora Village',
    idea1Title: 'Mélange à crêpes et gaufres signature',
    idea1Desc: 'Recréez les célèbres crêpes dorées de Cora à la maison avec un sachet gastronomique de 750 g.',
    idea2Title: 'Café torréfié Matin Soleil',
    idea2Desc: 'Café en grains ou moulu torréfié au Québec, parfait en duo avec nos tasses Cora.',
    idea3Title: 'Trio de confitures aux fruits',
    idea3Desc: 'Fraise, bleuet sauvage et framboise en petits lots célébrant l’ADN fruité de Cora.',
    idea4Title: 'Ensemble tablier « Mini-Chef »',
    idea4Desc: 'Tablier jaune soleil format enfant et mini fouet — parfait pour les familles Cora.',
    idea5Title: 'Pichet à sirop d’érable en céramique',
    idea5Desc: 'Pichet anti-goutte jaune Cora assorti à la planche JS Gourmet et aux ustensiles à crêpes.',
    whyKicker: 'Pourquoi lancer Cora Village?',
    whyTitle: 'Prolonger l’expérience Chez Cora',
    pillar1Title: 'Au-delà de la table du restaurant',
    pillar1Desc: 'Transformez vos clients fidèles en ambassadeurs quotidiens grâce à des articles utiles et chaleureux.',
    pillar2Title: 'Partenaires canadiens d’exception',
    pillar2Desc: 'Allie articles exclusifs Cora et marques reconnues telles qu’Escuminac, JS Gourmet et Foodiepages.',
    pillar3Title: 'Revenus toute l’année et aux Fêtes',
    pillar3Desc: 'Profitez des temps forts (Fête des Mères, Noël, cadeaux corporatifs) et des cartes-cadeaux en ligne.',
    footerTagline: 'Matins ensoleillés, érable du Canada et cadeaux déjeuner — inspiré par Chez Cora.',
    footerShop: 'Boutique',
    footerInfo: 'Service client',
    footerShipping: 'Livraison partout au Canada',
    footerCorporate: 'Cadeaux corporatifs et des Fêtes',
    footerNewsTitle: 'Club Matin Soleil',
    footerNewsDesc: 'Accédez en primeur aux coffrets saisonniers et nouveautés Cora Village.',
    footerNewsBtn: 'S’inscrire',
    cartDrawerTitle: 'Votre panier',
    subtotalLabel: 'Sous-total',
    shippingLabel: 'Livraison',
    totalLabel: 'Total estimé',
    checkoutBtn: 'Simuler le paiement (Démo)',
    emptyCart: 'Votre panier déjeuner est vide.',
    emptyCartSub: 'Ajoutez une tasse, un tablier ou un coffret pour tester la commande!',
    freeShippingUnlocked: '🎉 Vous profitez de la <strong>livraison GRATUITE</strong> au Canada!',
    freeShippingAway: 'Ajoutez <strong>{amount}</strong> pour obtenir la <strong>livraison GRATUITE</strong>!',
    freeLabel: 'GRATUIT',
    showingCount: '{count} articles affichés',
    noResults: 'Aucun article ne correspond à votre recherche.',
    addedToast: '« {name} » ajouté au panier!'
  }
};

// App State
const state = {
  lang: 'en',
  category: 'all',
  search: '',
  sort: 'featured',
  cart: [] // { key, productId, variant, price, qty }
};

// DOM Elements
const productGrid = document.getElementById('productGrid');
const resultsCount = document.getElementById('resultsCount');
const categoryPills = document.getElementById('categoryPills');
const sortSelect = document.getElementById('sortSelect');
const searchInput = document.getElementById('searchInput');
const langToggle = document.getElementById('langToggle');
const cartCount = document.getElementById('cartCount');
const cartDrawer = document.getElementById('cartDrawer');
const backdrop = document.getElementById('backdrop');
const productModal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const toastEl = document.getElementById('toast');

let toastTimer = null;

function t(key) {
  return TRANSLATIONS[state.lang][key] || TRANSLATIONS.en[key] || key;
}

function formatCAD(amount) {
  return `$${amount.toFixed(2)} CAD`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

function getCategoryLabel(cat) {
  const map = {
    merch: t('catMerch'),
    kitchen: t('catKitchen'),
    gourmet: t('catGourmet'),
    seasonal: t('catSeasonal'),
    giftcards: t('catGiftcards')
  };
  return map[cat] || cat;
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  langToggle.textContent = state.lang === 'en' ? 'FR' : 'EN';
  searchInput.placeholder = t('searchPlaceholder');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (TRANSLATIONS[state.lang][key]) {
      el.textContent = TRANSLATIONS[state.lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (TRANSLATIONS[state.lang][key]) {
      el.innerHTML = TRANSLATIONS[state.lang][key];
    }
  });

  renderProducts();
  renderCart();
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const matchesCat = state.category === 'all' || p.category === state.category;
    if (!matchesCat) return false;
    if (!q) return true;
    const hay = `${p.name.en} ${p.name.fr} ${p.desc.en} ${p.desc.fr} ${p.category}`.toLowerCase();
    return hay.includes(q);
  });

  if (state.sort === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  }
  return list;
}

function renderProducts() {
  const items = getFilteredProducts();
  resultsCount.textContent = t('showingCount').replace('{count}', items.length);

  if (items.length === 0) {
    productGrid.innerHTML = `<div class="empty-state">${t('noResults')}</div>`;
    return;
  }

  productGrid.innerHTML = items
    .map((p) => {
      const badgeHtml = p.badge
        ? `<span class="product-badge ${p.badge.type}">${p.badge[state.lang]}</span>`
        : '';

      return `
        <article class="product-card">
          <div class="product-media" data-quick-view="${p.id}">
            ${badgeHtml}
            <img src="${p.image}" alt="${p.name[state.lang]}" loading="lazy" />
            <button type="button" class="quick-view-btn" data-quick-view="${p.id}">${t('quickView')}</button>
          </div>
          <div class="product-body">
            <div class="product-cat">${getCategoryLabel(p.category)}</div>
            <h3 class="product-title" data-quick-view="${p.id}">${p.name[state.lang]}</h3>
            <p class="product-desc">${p.desc[state.lang]}</p>
            <div class="product-footer">
              <div class="product-price">
                ${p.compareAtPrice ? `<span class="was-inline">$${p.compareAtPrice.toFixed(2)}</span>` : ''}$${p.price.toFixed(2)} <small>CAD</small>
              </div>
              <button type="button" class="add-btn" data-add-id="${p.id}">${t('addToCart')}</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function openProductModal(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  let selectedVariant = p.variants ? p.variants.options[0] : null;
  if (p.id === 'gift-card') selectedVariant = '$50 CAD';

  const getPrice = () => {
    if (p.variants && p.variants.prices && selectedVariant) {
      return p.variants.prices[selectedVariant] || p.price;
    }
    return p.price;
  };

  const renderModalContent = () => {
    const variantHtml = p.variants
      ? `
        <div class="variant-group">
          <span class="variant-label">${p.variants.label[state.lang]}</span>
          <div class="variant-options">
            ${p.variants.options
              .map(
                (opt) => `
                  <button type="button" class="variant-chip ${opt === selectedVariant ? 'active' : ''}" data-variant="${opt}">
                    ${opt}
                  </button>
                `
              )
              .join('')}
          </div>
        </div>
      `
      : '';

    modalBody.innerHTML = `
      <div class="modal-grid">
        <div class="modal-media">
          <img src="${p.image}" alt="${p.name[state.lang]}" />
        </div>
        <div class="modal-content">
          <button type="button" class="close-icon-btn" id="closeModalBtn" aria-label="Close">&times;</button>
          <div class="product-cat">${getCategoryLabel(p.category)}</div>
          <h2 id="modalTitle">${p.name[state.lang]}</h2>
          <div class="modal-price">
            ${p.compareAtPrice ? `<span style="font-size: 1rem; color: var(--ink-muted); text-decoration: line-through; margin-right: 0.5rem;">${formatCAD(p.compareAtPrice)}</span>` : ''}${formatCAD(getPrice())}
          </div>
          <p class="modal-desc">${p.desc[state.lang]}</p>
          ${variantHtml}
          <ul class="modal-highlights">
            ${p.highlights[state.lang].map((h) => `<li>${h}</li>`).join('')}
          </ul>
          <button type="button" class="btn btn-primary" id="modalAddBtn" style="width: 100%;">
            ${t('addToCartFull')} — ${formatCAD(getPrice())}
          </button>
        </div>
      </div>
    `;

    modalBody.querySelector('#closeModalBtn').addEventListener('click', closeOverlays);
    modalBody.querySelectorAll('[data-variant]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedVariant = btn.getAttribute('data-variant');
        renderModalContent();
      });
    });

    modalBody.querySelector('#modalAddBtn').addEventListener('click', () => {
      addToCart(p.id, selectedVariant, getPrice());
      closeOverlays();
      openCart();
    });
  };

  renderModalContent();
  backdrop.classList.add('open');
  productModal.classList.add('open');
}

function addToCart(productId, variant = null, customPrice = null) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  const chosenVariant =
    variant || (p.id === 'gift-card' ? '$50 CAD' : p.variants ? p.variants.options[0] : null);
  const unitPrice = customPrice ?? p.price;
  const key = `${productId}::${chosenVariant || 'default'}`;

  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      productId,
      variant: chosenVariant,
      price: unitPrice,
      qty: 1
    });
  }

  renderCart();
  showToast(t('addedToast').replace('{name}', p.name[state.lang]));
}

function updateCartQty(key, delta) {
  const idx = state.cart.findIndex((i) => i.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  renderCart();
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalQty;

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  document.getElementById('shippingBarFill').style.width = `${progress}%`;
  const shippingMsgEl = document.getElementById('shippingMessage');
  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    shippingMsgEl.innerHTML = t('freeShippingUnlocked');
  } else {
    shippingMsgEl.innerHTML = t('freeShippingAway').replace('{amount}', formatCAD(remaining));
  }

  const cartItemsEl = document.getElementById('cartItems');
  const cartFooter = document.getElementById('cartFooter');

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="emoji">🥞</div>
        <strong>${t('emptyCart')}</strong>
        <p style="margin-top: 0.4rem; font-size: 0.88rem;">${t('emptyCartSub')}</p>
      </div>
    `;
    cartFooter.style.display = 'none';
    return;
  }

  cartFooter.style.display = 'block';
  cartItemsEl.innerHTML = state.cart
    .map((item) => {
      const p = PRODUCTS.find((prod) => prod.id === item.productId);
      if (!p) return '';
      return `
        <div class="cart-item">
          <img src="${p.image}" alt="${p.name[state.lang]}" />
          <div>
            <div class="cart-item-top">
              <div>
                <h4>${p.name[state.lang]}</h4>
                ${item.variant ? `<div class="cart-item-variant">${item.variant}</div>` : ''}
              </div>
              <button type="button" class="remove-btn" data-remove-key="${item.key}" aria-label="Remove">&times;</button>
            </div>
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button type="button" data-qty-dec="${item.key}">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-inc="${item.key}">+</button>
              </div>
              <strong>${formatCAD(item.price * item.qty)}</strong>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  document.getElementById('cartSubtotal').textContent = formatCAD(subtotal);
  document.getElementById('cartShipping').textContent =
    shippingCost === 0 ? t('freeLabel') : formatCAD(shippingCost);
  document.getElementById('cartTotal').textContent = formatCAD(subtotal + shippingCost);
}

function openCart() {
  productModal.classList.remove('open');
  backdrop.classList.add('open');
  cartDrawer.classList.add('open');
}

function closeOverlays() {
  backdrop.classList.remove('open');
  cartDrawer.classList.remove('open');
  productModal.classList.remove('open');
}

function openDemoCheckout() {
  const orderNum = `CV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  const total = subtotal + shippingCost;

  cartDrawer.classList.remove('open');
  modalBody.innerHTML = `
    <div class="checkout-box">
      <div class="check-circle">✓</div>
      <h2 style="font-family: var(--font-display); font-size: 1.75rem; margin-bottom: 0.5rem;">
        ${state.lang === 'en' ? 'Demo Order Confirmed!' : 'Commande démo confirmée!'}
      </h2>
      <p style="color: var(--ink-secondary); max-width: 440px; margin: 0 auto 1.25rem;">
        ${
          state.lang === 'en'
            ? `Thank you for testing the Cora Village Online Store POC! Order <strong>#${orderNum}</strong> for <strong>${formatCAD(total)}</strong> has been simulated.`
            : `Merci d’avoir testé le prototype Cora Village! La commande simulée <strong>#${orderNum}</strong> de <strong>${formatCAD(total)}</strong> est confirmée.`
        }
      </p>
      <p style="font-size: 0.84rem; color: var(--ink-muted); margin-bottom: 1.5rem;">
        ${
          state.lang === 'en'
            ? 'Next step: Connect this storefront experience to your .NET backend & payment gateway (Stripe / Moneris).'
            : 'Prochaine étape : relier cette boutique à votre backend .NET et passerelle de paiement (Stripe / Moneris).'
        }
      </p>
      <button type="button" class="btn btn-primary" id="finishDemoBtn">
        ${state.lang === 'en' ? 'Continue Browsing' : 'Continuer la visite'}
      </button>
    </div>
  `;

  state.cart = [];
  renderCart();

  backdrop.classList.add('open');
  productModal.classList.add('open');
  modalBody.querySelector('#finishDemoBtn').addEventListener('click', closeOverlays);
}

// Event Listeners
categoryPills.addEventListener('click', (e) => {
  const btn = e.target.closest('.cat-pill');
  if (!btn) return;
  state.category = btn.getAttribute('data-category');
  categoryPills.querySelectorAll('.cat-pill').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts();
});

sortSelect.addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderProducts();
});

searchInput.addEventListener('input', (e) => {
  state.search = e.target.value;
  renderProducts();
});

langToggle.addEventListener('click', () => {
  state.lang = state.lang === 'en' ? 'fr' : 'en';
  applyTranslations();
});

productGrid.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add-id]');
  if (addBtn) {
    addToCart(addBtn.getAttribute('data-add-id'));
    return;
  }
  const qv = e.target.closest('[data-quick-view]');
  if (qv) {
    openProductModal(qv.getAttribute('data-quick-view'));
  }
});

document.querySelectorAll('[data-quick-id]').forEach((card) => {
  card.addEventListener('click', () => {
    openProductModal(card.getAttribute('data-quick-id'));
  });
});

document.getElementById('heroHolidayBtn').addEventListener('click', () => {
  state.category = 'seasonal';
  categoryPills.querySelectorAll('.cat-pill').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-category') === 'seasonal');
  });
  renderProducts();
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('spotlightShopBtn').addEventListener('click', () => {
  state.category = 'seasonal';
  categoryPills.querySelectorAll('.cat-pill').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-category') === 'seasonal');
  });
  renderProducts();
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
});

document.querySelectorAll('[data-filter-link]').forEach((link) => {
  link.addEventListener('click', () => {
    const cat = link.getAttribute('data-filter-link');
    state.category = cat;
    categoryPills.querySelectorAll('.cat-pill').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-category') === cat);
    });
    renderProducts();
  });
});

document.getElementById('openCartBtn').addEventListener('click', openCart);
document.getElementById('closeCartBtn').addEventListener('click', closeOverlays);
backdrop.addEventListener('click', closeOverlays);

document.getElementById('cartItems').addEventListener('click', (e) => {
  const dec = e.target.closest('[data-qty-dec]');
  if (dec) return updateCartQty(dec.getAttribute('data-qty-dec'), -1);
  const inc = e.target.closest('[data-qty-inc]');
  if (inc) return updateCartQty(inc.getAttribute('data-qty-inc'), 1);
  const rem = e.target.closest('[data-remove-key]');
  if (rem) return updateCartQty(rem.getAttribute('data-remove-key'), -999);
});

document.getElementById('checkoutBtn').addEventListener('click', openDemoCheckout);

document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('newsletterEmail').value = '';
  showToast(
    state.lang === 'en'
      ? '☀️ Welcome to the Sunny Morning Club!'
      : '☀️ Bienvenue dans le Club Matin Soleil!'
  );
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeOverlays();
});

// Initial Render
applyTranslations();

