import { Cart, Coupon, Order, Product, Review, User } from './schema.ts';

class DatabaseStore {
  public products: Product[] = [];
  public users: User[] = [];
  public carts: Map<string, Cart> = new Map();
  public orders: Order[] = [];
  public coupons: Coupon[] = [];
  public reviews: Review[] = [];

  constructor() {
    this.seedInitialData();
  }

  private seedInitialData() {
    // 1. Menswear Coupons (Myntra/Ajio style)
    this.coupons = [
      {
        code: 'BLACKSHEEP15',
        description: 'Extra 15% OFF on all Men\'s Streetwear & Casuals',
        discountType: 'percentage',
        discountValue: 15,
        minOrderValue: 999,
        isActive: true,
        expiresAt: '2026-12-31T23:59:59Z',
      },
      {
        code: 'FIRST400',
        description: 'Flat ₹400 OFF on your first purchase above ₹1,799',
        discountType: 'fixed',
        discountValue: 400,
        minOrderValue: 1799,
        isActive: true,
        expiresAt: '2026-12-31T23:59:59Z',
      },
      {
        code: 'MEGAMEN25',
        description: 'Mega 25% OFF on Orders above ₹2,499',
        discountType: 'percentage',
        discountValue: 25,
        minOrderValue: 2499,
        isActive: true,
        expiresAt: '2026-12-31T23:59:59Z',
      },
      {
        code: 'STREET500',
        description: 'Flat ₹500 OFF on Cargo & Selvedge Denim Collections',
        discountType: 'fixed',
        discountValue: 500,
        minOrderValue: 2999,
        isActive: true,
        expiresAt: '2026-12-31T23:59:59Z',
      },
    ];

    // 2. Initial Users
    this.users = [
      {
        id: 'usr_admin',
        email: 'admin@blacksheep.in',
        passwordHash: 'admin123',
        fullName: 'Black Sheep Admin',
        role: 'admin',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'usr_customer_1',
        email: 'kishore.tngl@gmail.com',
        passwordHash: 'password123',
        fullName: 'Kishore K',
        phone: '+91 98450 12345',
        role: 'customer',
        address: {
          id: 'addr_1',
          fullName: 'Kishore K',
          addressLine1: 'Villa 14, Palm Meadows, Whitefield',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560066',
          country: 'India',
          phone: '+91 98450 12345',
        },
        createdAt: new Date().toISOString(),
      },
    ];

    // 3. Men's Wear Catalog (Ajio / Myntra / Amazon / Meesho benchmarks)
    this.products = [
      {
        id: 'prod_tee_acid',
        title: 'The Black Sheep Acid-Wash Oversized Heavy Tee',
        handle: 'the-black-sheep-acid-wash-oversized-heavy-tee',
        description: 'Constructed from premium combed cotton with an authentic mineral acid wash treatment. Features heavy drop shoulders, structured 1.25" neck ribbing, and relaxed streetwear draping.',
        categoryId: 'cat_tees',
        categoryName: 'Oversized T-Shirts',
        collectionName: 'Streetwear Drop',
        mrp: 1999,
        price: 899,
        discountPercentage: 55,
        fit: 'Oversized',
        fabric: '100% Super Combed Heavy Cotton',
        occasion: 'Streetwear',
        badge: 'TRENDING',
        hsnCode: '6109',
        images: [
          'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80',
        ],
        variants: [
          { id: 'var_acid_s', productId: 'prod_tee_acid', sku: 'BS-ACID-S', size: 'S', color: 'Mineral Charcoal', colorHex: '#27272a', inventoryQuantity: 28, inStock: true },
          { id: 'var_acid_m', productId: 'prod_tee_acid', sku: 'BS-ACID-M', size: 'M', color: 'Mineral Charcoal', colorHex: '#27272a', inventoryQuantity: 45, inStock: true },
          { id: 'var_acid_l', productId: 'prod_tee_acid', sku: 'BS-ACID-L', size: 'L', color: 'Mineral Charcoal', colorHex: '#27272a', inventoryQuantity: 36, inStock: true },
          { id: 'var_acid_xl', productId: 'prod_tee_acid', sku: 'BS-ACID-XL', size: 'XL', color: 'Mineral Charcoal', colorHex: '#27272a', inventoryQuantity: 20, inStock: true },
          { id: 'var_acid_xxl', productId: 'prod_tee_acid', sku: 'BS-ACID-XXL', size: 'XXL', color: 'Mineral Charcoal', colorHex: '#27272a', inventoryQuantity: 14, inStock: true },
        ],
        rating: 4.8,
        reviewCount: 342,
        tags: ['Oversized', 'Acid Wash', 'Streetwear', 'Drop Shoulder', 'Black Sheep Exclusive'],
        isPublished: true,
        isDealOfTheDay: true,
        returnPolicy: '14 Days Easy Return & Exchange',
        deliveryDays: 2,
        createdAt: '2026-03-01T10:00:00Z',
        updatedAt: '2026-03-24T10:00:00Z',
      },
      {
        id: 'prod_tee_boxy',
        title: 'Minimalist Boxy Fit Heavy Tee',
        handle: 'minimalist-boxy-fit-heavy-tee',
        description: 'Engineered for a modern boxy silhouette that stays crisp through daily wear. Features high-density compact cotton, seamless side construction, and an elevated minimalist profile.',
        categoryId: 'cat_tees',
        categoryName: 'Oversized T-Shirts',
        collectionName: 'Essentials',
        mrp: 1699,
        price: 749,
        discountPercentage: 56,
        fit: 'Boxy',
        fabric: '100% Organic Compact Cotton',
        occasion: 'Casual',
        badge: 'BESTSELLER',
        hsnCode: '6109',
        images: [
          'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=80',
        ],
        variants: [
          { id: 'var_bx_s_wht', productId: 'prod_tee_boxy', sku: 'BS-BXY-WHT-S', size: 'S', color: 'Chalk White', colorHex: '#f4f4f5', inventoryQuantity: 30, inStock: true },
          { id: 'var_bx_m_wht', productId: 'prod_tee_boxy', sku: 'BS-BXY-WHT-M', size: 'M', color: 'Chalk White', colorHex: '#f4f4f5', inventoryQuantity: 52, inStock: true },
          { id: 'var_bx_l_wht', productId: 'prod_tee_boxy', sku: 'BS-BXY-WHT-L', size: 'L', color: 'Chalk White', colorHex: '#f4f4f5', inventoryQuantity: 41, inStock: true },
          { id: 'var_bx_xl_wht', productId: 'prod_tee_boxy', sku: 'BS-BXY-WHT-XL', size: 'XL', color: 'Chalk White', colorHex: '#f4f4f5', inventoryQuantity: 18, inStock: true },
        ],
        rating: 4.9,
        reviewCount: 420,
        tags: ['Boxy', 'Chalk White', 'Everyday Minimal', 'Heavyweight'],
        isPublished: true,
        returnPolicy: '14 Days Easy Return & Exchange',
        deliveryDays: 2,
        createdAt: '2026-03-02T10:00:00Z',
        updatedAt: '2026-03-24T10:00:00Z',
      },
      {
        id: 'prod_shirt_linen',
        title: 'Cuban Camp Collar Pure Flax Linen Shirt',
        handle: 'cuban-camp-collar-pure-flax-linen-shirt',
        description: 'Breezy luxury resort shirt crafted from premium pure flax linen. Tailored with an open notched camp collar, mother-of-pearl buttons, and French seams. Ideal for summer vacations and rooftop parties.',
        categoryId: 'cat_shirts',
        categoryName: 'Casual Shirts',
        collectionName: 'Resort Collection',
        mrp: 3499,
        price: 1699,
        discountPercentage: 51,
        fit: 'Relaxed',
        fabric: '100% Certified Flax Linen',
        occasion: 'Partywear',
        badge: '50% OFF',
        hsnCode: '6205',
        images: [
          'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&auto=format&fit=crop&q=80',
        ],
        variants: [
          { id: 'var_lin_s_snd', productId: 'prod_shirt_linen', sku: 'BS-LIN-SND-S', size: 'S', color: 'Desert Sand', colorHex: '#d7c4b7', inventoryQuantity: 16, inStock: true },
          { id: 'var_lin_m_snd', productId: 'prod_shirt_linen', sku: 'BS-LIN-SND-M', size: 'M', color: 'Desert Sand', colorHex: '#d7c4b7', inventoryQuantity: 25, inStock: true },
          { id: 'var_lin_l_snd', productId: 'prod_shirt_linen', sku: 'BS-LIN-SND-L', size: 'L', color: 'Desert Sand', colorHex: '#d7c4b7', inventoryQuantity: 20, inStock: true },
          { id: 'var_lin_xl_snd', productId: 'prod_shirt_linen', sku: 'BS-LIN-SND-XL', size: 'XL', color: 'Desert Sand', colorHex: '#d7c4b7', inventoryQuantity: 12, inStock: true },
        ],
        rating: 4.7,
        reviewCount: 189,
        tags: ['Pure Linen', 'Camp Collar', 'Resort', 'Breezy', 'Vacation'],
        isPublished: true,
        returnPolicy: '14 Days Easy Return & Exchange',
        deliveryDays: 1,
        createdAt: '2026-03-05T10:00:00Z',
        updatedAt: '2026-03-24T10:00:00Z',
      },
      {
        id: 'prod_shirt_oxford',
        title: 'Tailored Oxford Cloth Button-Down Shirt',
        handle: 'tailored-oxford-cloth-button-down-shirt',
        description: 'Classic American Ivy-league inspired pinpoint basket weave oxford shirt. Features a rolling button-down collar, box pleat with locker loop, and reinforced side gussets.',
        categoryId: 'cat_shirts',
        categoryName: 'Casual Shirts',
        collectionName: 'Smart Casuals',
        mrp: 2799,
        price: 1299,
        discountPercentage: 54,
        fit: 'Slim',
        fabric: '100% 2-Ply Combed Oxford Cotton',
        occasion: 'Smart Casual',
        hsnCode: '6205',
        images: [
          'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&auto=format&fit=crop&q=80',
        ],
        variants: [
          { id: 'var_ox_s_sky', productId: 'prod_shirt_oxford', sku: 'BS-OX-SKY-S', size: 'S', color: 'Oxford Sky Blue', colorHex: '#93c5fd', inventoryQuantity: 22, inStock: true },
          { id: 'var_ox_m_sky', productId: 'prod_shirt_oxford', sku: 'BS-OX-SKY-M', size: 'M', color: 'Oxford Sky Blue', colorHex: '#93c5fd', inventoryQuantity: 34, inStock: true },
          { id: 'var_ox_l_sky', productId: 'prod_shirt_oxford', sku: 'BS-OX-SKY-L', size: 'L', color: 'Oxford Sky Blue', colorHex: '#93c5fd', inventoryQuantity: 28, inStock: true },
          { id: 'var_ox_xl_sky', productId: 'prod_shirt_oxford', sku: 'BS-OX-SKY-XL', size: 'XL', color: 'Oxford Sky Blue', colorHex: '#93c5fd', inventoryQuantity: 15, inStock: true },
        ],
        rating: 4.8,
        reviewCount: 215,
        tags: ['Oxford Cloth', 'Office Wear', 'Button Down', 'Pinpoint'],
        isPublished: true,
        returnPolicy: '14 Days Easy Return & Exchange',
        deliveryDays: 2,
        createdAt: '2026-03-08T10:00:00Z',
        updatedAt: '2026-03-24T10:00:00Z',
      },
      {
        id: 'prod_hoodie_terry',
        title: 'Heavy Loopback Streetwear Hoodie',
        handle: 'heavy-loopback-streetwear-hoodie',
        description: 'Substantial French Terry knit with a plush unbrushed loop interior. Features an architectural double-layer hood that stands upright without drawstrings, flatlock 5-thread stitching, and kangaroo pouch.',
        categoryId: 'cat_hoodies',
        categoryName: 'Hoodies & Sweatshirts',
        collectionName: 'Streetwear Drop',
        mrp: 3999,
        price: 1999,
        discountPercentage: 50,
        fit: 'Oversized',
        fabric: '100% Cotton Heavy French Terry',
        occasion: 'Streetwear',
        badge: 'DEAL OF THE DAY',
        hsnCode: '6110',
        images: [
          'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&auto=format&fit=crop&q=80',
        ],
        variants: [
          { id: 'var_hd_s_hth', productId: 'prod_hoodie_terry', sku: 'BS-HD-HTH-S', size: 'S', color: 'Heather Oatmeal', colorHex: '#d6d3d1', inventoryQuantity: 15, inStock: true },
          { id: 'var_hd_m_hth', productId: 'prod_hoodie_terry', sku: 'BS-HD-HTH-M', size: 'M', color: 'Heather Oatmeal', colorHex: '#d6d3d1', inventoryQuantity: 30, inStock: true },
          { id: 'var_hd_l_hth', productId: 'prod_hoodie_terry', sku: 'BS-HD-HTH-L', size: 'L', color: 'Heather Oatmeal', colorHex: '#d6d3d1', inventoryQuantity: 24, inStock: true },
          { id: 'var_hd_xl_hth', productId: 'prod_hoodie_terry', sku: 'BS-HD-HTH-XL', size: 'XL', color: 'Heather Oatmeal', colorHex: '#d6d3d1', inventoryQuantity: 12, inStock: true },
        ],
        rating: 4.9,
        reviewCount: 512,
        tags: ['French Terry', 'Heavy Hoodie', 'Oversized', 'Winter Wear', 'Streetwear'],
        isPublished: true,
        isDealOfTheDay: true,
        returnPolicy: '14 Days Easy Return & Exchange',
        deliveryDays: 1,
        createdAt: '2026-03-10T10:00:00Z',
        updatedAt: '2026-03-24T10:00:00Z',
      },
      {
        id: 'prod_cargo_tactical',
        title: 'Tactical 6-Pocket Relaxed Cargo Pants',
        handle: 'tactical-6-pocket-relaxed-cargo-pants',
        description: 'Tough yet comfortable cotton ripstop cargo trousers engineered with 6 functional utility pockets, articulated knee pleats, and an adjustable bungee hem for tapered styling.',
        categoryId: 'cat_cargos',
        categoryName: 'Cargo Pants & Chinos',
        collectionName: 'Streetwear Drop',
        mrp: 3299,
        price: 1499,
        discountPercentage: 55,
        fit: 'Relaxed',
        fabric: 'Cotton Ripstop with 2% Spandex',
        occasion: 'Streetwear',
        badge: 'HOT SELLER',
        hsnCode: '6203',
        images: [
          'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?w=800&auto=format&fit=crop&q=80',
        ],
        variants: [
          { id: 'var_crg_30_olv', productId: 'prod_cargo_tactical', sku: 'BS-CRG-OLV-30', size: 'S', color: 'Tactical Olive', colorHex: '#4d5d43', inventoryQuantity: 18, inStock: true },
          { id: 'var_crg_32_olv', productId: 'prod_cargo_tactical', sku: 'BS-CRG-OLV-32', size: 'M', color: 'Tactical Olive', colorHex: '#4d5d43', inventoryQuantity: 28, inStock: true },
          { id: 'var_crg_34_olv', productId: 'prod_cargo_tactical', sku: 'BS-CRG-OLV-34', size: 'L', color: 'Tactical Olive', colorHex: '#4d5d43', inventoryQuantity: 22, inStock: true },
          { id: 'var_crg_36_olv', productId: 'prod_cargo_tactical', sku: 'BS-CRG-OLV-36', size: 'XL', color: 'Tactical Olive', colorHex: '#4d5d43', inventoryQuantity: 14, inStock: true },
        ],
        rating: 4.8,
        reviewCount: 310,
        tags: ['Cargo Pants', 'Tactical', 'Ripstop', 'Streetwear', 'Pockets'],
        isPublished: true,
        returnPolicy: '14 Days Easy Return & Exchange',
        deliveryDays: 2,
        createdAt: '2026-03-12T10:00:00Z',
        updatedAt: '2026-03-24T10:00:00Z',
      },
      {
        id: 'prod_denim_selvedge',
        title: 'Red-Line Selvedge Raw Denim Jeans',
        handle: 'red-line-selvedge-raw-denim-jeans',
        description: 'Authentic shuttle-loom woven heavyweight raw denim with iconic red-line selvedge ID on the outseams. Custom donut button fly, copper rivets, and chainstitched hem. Molds to your body for custom honeycombs and whiskers.',
        categoryId: 'cat_denim',
        categoryName: 'Denim Jeans',
        collectionName: 'Heritage Artisanal',
        mrp: 4999,
        price: 2499,
        discountPercentage: 50,
        fit: 'Regular',
        fabric: '100% Shuttle-Loom Cotton Denim (14.5oz)',
        occasion: 'Casual',
        badge: 'LIMITED DROP',
        hsnCode: '6203',
        images: [
          'https://images.unsplash.com/photo-1542272604-780c96856592?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80',
        ],
        variants: [
          { id: 'var_dnm_s', productId: 'prod_denim_selvedge', sku: 'BS-DNM-IND-S', size: 'S', color: 'Raw Deep Indigo', colorHex: '#1e3a8a', inventoryQuantity: 10, inStock: true },
          { id: 'var_dnm_m', productId: 'prod_denim_selvedge', sku: 'BS-DNM-IND-M', size: 'M', color: 'Raw Deep Indigo', colorHex: '#1e3a8a', inventoryQuantity: 18, inStock: true },
          { id: 'var_dnm_l', productId: 'prod_denim_selvedge', sku: 'BS-DNM-IND-L', size: 'L', color: 'Raw Deep Indigo', colorHex: '#1e3a8a', inventoryQuantity: 15, inStock: true },
          { id: 'var_dnm_xl', productId: 'prod_denim_selvedge', sku: 'BS-DNM-IND-XL', size: 'XL', color: 'Raw Deep Indigo', colorHex: '#1e3a8a', inventoryQuantity: 8, inStock: true },
        ],
        rating: 5.0,
        reviewCount: 164,
        tags: ['Selvedge Denim', 'Raw Denim', 'Shuttle Loom', 'Heritage', 'Indigo'],
        isPublished: true,
        returnPolicy: '14 Days Easy Return & Exchange',
        deliveryDays: 2,
        createdAt: '2026-03-15T10:00:00Z',
        updatedAt: '2026-03-24T10:00:00Z',
      },
      {
        id: 'prod_jacket_shacket',
        title: 'Reversible Streetwear Puffer Shacket',
        handle: 'reversible-streetwear-puffer-shacket',
        description: 'Dual-style outer layer functioning as a quilted thermal shirt-jacket on one side and a sleek matte windbreaker on the reverse. Snap-button closure, storm cuffs, and fleece-lined chest pockets.',
        categoryId: 'cat_jackets',
        categoryName: 'Jackets & Shackets',
        collectionName: 'Streetwear Drop',
        mrp: 4499,
        price: 2299,
        discountPercentage: 49,
        fit: 'Relaxed',
        fabric: 'High-Density Matte Nylon with Polyfill',
        occasion: 'Streetwear',
        badge: 'TRENDING',
        hsnCode: '6201',
        images: [
          'https://images.unsplash.com/photo-1548883354-7622d03aca27?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1544441893-675973e31985?w=800&auto=format&fit=crop&q=80',
        ],
        variants: [
          { id: 'var_jkt_m', productId: 'prod_jacket_shacket', sku: 'BS-JKT-BLK-M', size: 'M', color: 'Matte Obsidian', colorHex: '#18181b', inventoryQuantity: 14, inStock: true },
          { id: 'var_jkt_l', productId: 'prod_jacket_shacket', sku: 'BS-JKT-BLK-L', size: 'L', color: 'Matte Obsidian', colorHex: '#18181b', inventoryQuantity: 18, inStock: true },
          { id: 'var_jkt_xl', productId: 'prod_jacket_shacket', sku: 'BS-JKT-BLK-XL', size: 'XL', color: 'Matte Obsidian', colorHex: '#18181b', inventoryQuantity: 10, inStock: true },
        ],
        rating: 4.8,
        reviewCount: 96,
        tags: ['Puffer Jacket', 'Shacket', 'Reversible', 'Streetwear', 'Outerwear'],
        isPublished: true,
        returnPolicy: '14 Days Easy Return & Exchange',
        deliveryDays: 1,
        createdAt: '2026-03-18T10:00:00Z',
        updatedAt: '2026-03-24T10:00:00Z',
      },
    ];

    // 4. Initial Reviews
    this.reviews = [
      {
        id: 'rev_1',
        productId: 'prod_tee_acid',
        userId: 'usr_customer_1',
        userName: 'Aarav Sharma',
        rating: 5,
        title: 'Best oversized tee under ₹1000 in India!',
        comment: 'The collar does not loosen after washes, and the acid wash looks even better in person than the photos. Heavy streetwear drape is on point.',
        verifiedPurchase: true,
        helpfulCount: 42,
        createdAt: '2026-03-15T12:00:00Z',
      },
      {
        id: 'rev_2',
        productId: 'prod_hoodie_terry',
        userId: 'usr_cust_2',
        userName: 'Rohan Mehra',
        rating: 5,
        title: 'Structured hood stands up without drawstrings, love it',
        comment: 'Pure cotton loopback inside, no synthetic fleece sweating. Delivered via Delhivery in just 24 hours to Bengaluru.',
        verifiedPurchase: true,
        helpfulCount: 29,
        createdAt: '2026-03-19T14:30:00Z',
      },
      {
        id: 'rev_3',
        productId: 'prod_denim_selvedge',
        userId: 'usr_cust_3',
        userName: 'Aditya Roy',
        rating: 5,
        title: 'Authentic selvedge redline, incredible quality at 2.5k',
        comment: 'You cannot find 14.5oz shuttle-loom raw denim at this price on Myntra or Ajio. Stiff initially but fading beautifully.',
        verifiedPurchase: true,
        helpfulCount: 38,
        createdAt: '2026-03-22T08:15:00Z',
      },
    ];

    // 5. Seed initial completed order
    this.orders = [
      {
        id: 'ord_sample_1',
        orderNumber: 'BS-2026-8941',
        userId: 'usr_customer_1',
        customerEmail: 'kishore.tngl@gmail.com',
        customerName: 'Kishore K',
        shippingAddress: {
          id: 'addr_1',
          fullName: 'Kishore K',
          addressLine1: 'Villa 14, Palm Meadows, Whitefield',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560066',
          country: 'India',
          phone: '+91 98450 12345',
        },
        items: [
          {
            id: 'item_1',
            productId: 'prod_tee_acid',
            variantId: 'var_acid_m',
            title: 'The Black Sheep Acid-Wash Oversized Heavy Tee - M',
            image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80',
            size: 'M',
            color: 'Mineral Charcoal',
            fit: 'Oversized',
            unitPrice: 899,
            mrp: 1999,
            quantity: 1,
            totalPrice: 899,
            hsnCode: '6109',
          },
          {
            id: 'item_2',
            productId: 'prod_cargo_tactical',
            variantId: 'var_crg_32_olv',
            title: 'Tactical 6-Pocket Relaxed Cargo Pants - M',
            image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80',
            size: 'M',
            color: 'Tactical Olive',
            fit: 'Relaxed',
            unitPrice: 1499,
            mrp: 3299,
            quantity: 1,
            totalPrice: 1499,
            hsnCode: '6203',
          },
        ],
        subtotal: 2398,
        totalDiscount: 2900,
        couponCode: 'BLACKSHEEP15',
        couponDiscount: 359.7,
        taxAmount: 224.2,
        gstBreakdown: [
          {
            hsnCode: '6109',
            itemSubtotal: 764.15,
            applicableRate: 5,
            cgstRate: 2.5,
            cgstAmount: 19.1,
            sgstRate: 2.5,
            sgstAmount: 19.1,
            igstRate: 0,
            igstAmount: 0,
            totalTax: 38.2,
            isInterState: false,
          },
          {
            hsnCode: '6203',
            itemSubtotal: 1274.15,
            applicableRate: 12,
            cgstRate: 6,
            cgstAmount: 76.45,
            sgstRate: 6,
            sgstAmount: 76.45,
            igstRate: 0,
            igstAmount: 0,
            totalTax: 152.9,
            isInterState: false,
          },
        ],
        shippingFee: 0,
        totalAmount: 2262.5,
        paymentMethod: 'razorpay',
        paymentStatus: 'captured',
        paymentId: 'pay_rzp_live_983214',
        orderStatus: 'shipped',
        shiprocketAwb: 'SR-BLR-894102',
        shiprocketCourier: 'Delhivery Surface',
        shiprocketTrackingUrl: 'https://shiprocket.co/tracking/SR-BLR-894102',
        trackingHistory: [
          {
            status: 'MANIFEST_GENERATED',
            description: 'Order manifest created and assigned to Delhivery Surface via Shiprocket',
            location: 'The Black Sheep Central Hub, Bengaluru',
            timestamp: '2026-03-24T10:00:00Z',
          },
          {
            status: 'PICKED_UP',
            description: 'Shipment handed over to courier executive',
            location: 'Whitefield Sorting Center, Bengaluru',
            timestamp: '2026-03-24T15:30:00Z',
          },
          {
            status: 'IN_TRANSIT',
            description: 'Consignment moving through regional sorting network',
            location: 'Bengaluru East Delivery Hub',
            timestamp: '2026-03-25T08:00:00Z',
          },
        ],
        createdAt: '2026-03-24T09:30:00Z',
      },
    ];
  }

  // --- Admin Product CRUD ---
  public addProduct(p: Partial<Product>): Product {
    const id = `prod_${Date.now()}`;
    const mrp = Number(p.mrp) || 1999;
    const price = Number(p.price) || 899;
    const discountPercentage = Math.round(((mrp - price) / mrp) * 100);

    const newProd: Product = {
      id,
      title: p.title || 'The Black Sheep New Release',
      handle: (p.title || 'new-product').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: p.description || 'Exclusive men\'s streetwear cut from premium cotton.',
      categoryId: p.categoryId || 'cat_tees',
      categoryName: p.categoryName || 'Oversized T-Shirts',
      collectionName: p.collectionName || 'Streetwear Drop',
      mrp,
      price,
      discountPercentage,
      fit: p.fit || 'Oversized',
      fabric: p.fabric || '100% Combed Cotton',
      occasion: p.occasion || 'Streetwear',
      badge: p.badge || 'NEW ARRIVAL' as any,
      hsnCode: p.hsnCode || '6109',
      images: p.images && p.images.length > 0 ? p.images : ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800'],
      variants: p.variants || [
        { id: `var_${Date.now()}_s`, productId: id, sku: `BS-${id.slice(-4)}-S`, size: 'S', color: 'Black', colorHex: '#18181b', inventoryQuantity: 20, inStock: true },
        { id: `var_${Date.now()}_m`, productId: id, sku: `BS-${id.slice(-4)}-M`, size: 'M', color: 'Black', colorHex: '#18181b', inventoryQuantity: 35, inStock: true },
        { id: `var_${Date.now()}_l`, productId: id, sku: `BS-${id.slice(-4)}-L`, size: 'L', color: 'Black', colorHex: '#18181b', inventoryQuantity: 25, inStock: true },
        { id: `var_${Date.now()}_xl`, productId: id, sku: `BS-${id.slice(-4)}-XL`, size: 'XL', color: 'Black', colorHex: '#18181b', inventoryQuantity: 15, inStock: true },
      ],
      rating: 5.0,
      reviewCount: 0,
      tags: p.tags || ['New Arrival', 'Streetwear'],
      isPublished: true,
      returnPolicy: '14 Days Easy Return & Exchange',
      deliveryDays: 2,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.products.unshift(newProd);
    return newProd;
  }

  public updateProduct(id: string, updates: Partial<Product>): Product | null {
    const idx = this.products.findIndex(p => p.id === id);
    if (idx === -1) return null;

    const current = this.products[idx];
    const mrp = updates.mrp !== undefined ? Number(updates.mrp) : current.mrp;
    const price = updates.price !== undefined ? Number(updates.price) : current.price;
    const discountPercentage = Math.round(((mrp - price) / mrp) * 100);

    const updated: Product = {
      ...current,
      ...updates,
      mrp,
      price,
      discountPercentage,
      updatedAt: new Date().toISOString(),
    };

    this.products[idx] = updated;
    return updated;
  }

  public deleteProduct(id: string): boolean {
    const initialLen = this.products.length;
    this.products = this.products.filter(p => p.id !== id);
    return this.products.length < initialLen;
  }
}

export const db = new DatabaseStore();
