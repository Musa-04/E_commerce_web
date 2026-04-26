/* ==================== CUSTOM PRODUCT DATABASE ==================== */
const customProducts = [
    // ─── SMARTPHONES ───
    {
        id: 1001, title: "iPhone 15 Pro Max", category: "smartphones", price: 1199,
        rating: 4.9, discountPercentage: 8,
        description: "Titanium design, A17 Pro chip, 48MP camera system.",
        thumbnail: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1002, title: "Samsung Galaxy S24 Ultra", category: "smartphones", price: 1299,
        rating: 4.8, discountPercentage: 10,
        description: "Galaxy AI, 200MP camera, S Pen built-in.",
        thumbnail: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1003, title: "Google Pixel 8 Pro", category: "smartphones", price: 999,
        rating: 4.7, discountPercentage: 12,
        description: "Tensor G3, best-in-class AI photography.",
        thumbnail: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1004, title: "OnePlus 12", category: "smartphones", price: 799,
        rating: 4.6, discountPercentage: 15,
        description: "Snapdragon 8 Gen 3, Hasselblad camera.",
        thumbnail: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1005, title: "Xiaomi 14 Ultra", category: "smartphones", price: 899,
        rating: 4.5, discountPercentage: 5,
        description: "Leica optics, Snapdragon 8 Gen 3.",
        thumbnail: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop&q=80"
    },

    // ─── LAPTOPS ───
    {
        id: 1006, title: "MacBook Pro 16\" M3 Max", category: "laptops", price: 2499,
        rating: 4.9, discountPercentage: 5,
        description: "M3 Max chip, 36GB memory, Liquid Retina XDR.",
        thumbnail: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1007, title: "Dell XPS 15", category: "laptops", price: 1599,
        rating: 4.7, discountPercentage: 12,
        description: "InfinityEdge OLED, Intel Core Ultra 7.",
        thumbnail: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1008, title: "ASUS ROG Zephyrus G16", category: "laptops", price: 1899,
        rating: 4.8, discountPercentage: 8,
        description: "RTX 4070, 240Hz OLED gaming display.",
        thumbnail: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1009, title: "Lenovo ThinkPad X1 Carbon", category: "laptops", price: 1449,
        rating: 4.6, discountPercentage: 10,
        description: "Ultra-light business laptop, Intel vPro.",
        thumbnail: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1010, title: "HP Spectre x360", category: "laptops", price: 1349,
        rating: 4.5, discountPercentage: 15,
        description: "2-in-1 convertible, 3K OLED touchscreen.",
        thumbnail: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&h=400&fit=crop&q=80"
    },

    // ─── AUDIO ───
    {
        id: 1011, title: "Sony WH-1000XM5", category: "audio", price: 349,
        rating: 4.9, discountPercentage: 20,
        description: "Industry-leading noise cancellation headphones.",
        thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1012, title: "AirPods Pro 2nd Gen", category: "audio", price: 249,
        rating: 4.8, discountPercentage: 10,
        description: "Adaptive Audio, USB-C, MagSafe case.",
        thumbnail: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1013, title: "Bose QuietComfort Ultra", category: "audio", price: 429,
        rating: 4.7, discountPercentage: 8,
        description: "Immersive spatial audio, world-class ANC.",
        thumbnail: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1014, title: "Marshall Major IV", category: "audio", price: 149,
        rating: 4.5, discountPercentage: 12,
        description: "Iconic design, 80+ hours battery life.",
        thumbnail: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop&q=80"
    },

    // ─── WATCHES ───
    {
        id: 1015, title: "Apple Watch Ultra 2", category: "watches", price: 799,
        rating: 4.9, discountPercentage: 5,
        description: "Titanium case, precision dual-frequency GPS.",
        thumbnail: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1016, title: "Rolex Submariner", category: "watches", price: 8950,
        rating: 5.0, discountPercentage: 0,
        description: "Iconic dive watch, Oystersteel, Cerachrom bezel.",
        thumbnail: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1017, title: "Samsung Galaxy Watch 6", category: "watches", price: 329,
        rating: 4.5, discountPercentage: 18,
        description: "Advanced health monitoring, sapphire crystal.",
        thumbnail: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1018, title: "TAG Heuer Connected", category: "watches", price: 1899,
        rating: 4.6, discountPercentage: 8,
        description: "Luxury smartwatch, Swiss craftsmanship.",
        thumbnail: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&h=400&fit=crop&q=80"
    },

    // ─── SNEAKERS ───
    {
        id: 1019, title: "Nike Air Jordan 1 Retro", category: "sneakers", price: 180,
        rating: 4.9, discountPercentage: 0,
        description: "Iconic silhouette, premium leather upper.",
        thumbnail: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1020, title: "Adidas Ultraboost 23", category: "sneakers", price: 190,
        rating: 4.7, discountPercentage: 20,
        description: "BOOST midsole energy return, Primeknit upper.",
        thumbnail: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1021, title: "New Balance 550", category: "sneakers", price: 110,
        rating: 4.6, discountPercentage: 10,
        description: "Retro basketball-inspired streetwear classic.",
        thumbnail: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1022, title: "Nike Air Max 90", category: "sneakers", price: 130,
        rating: 4.8, discountPercentage: 15,
        description: "Timeless design, visible Air cushioning.",
        thumbnail: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1023, title: "Converse Chuck 70", category: "sneakers", price: 85,
        rating: 4.5, discountPercentage: 5,
        description: "Vintage canvas, premium cushioning.",
        thumbnail: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=400&h=400&fit=crop&q=80"
    },

    // ─── BEAUTY ───
    {
        id: 1024, title: "Charlotte Tilbury Pillow Talk Set", category: "beauty", price: 75,
        rating: 4.8, discountPercentage: 10,
        description: "Iconic lip & cheek set, universally flattering.",
        thumbnail: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1025, title: "Dyson Airwrap Complete", category: "beauty", price: 599,
        rating: 4.7, discountPercentage: 0,
        description: "Multi-styler, Coanda airflow technology.",
        thumbnail: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1026, title: "La Mer Moisturizing Cream", category: "beauty", price: 190,
        rating: 4.9, discountPercentage: 5,
        description: "Cell-renewing Miracle Broth™.",
        thumbnail: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1027, title: "Tom Ford Oud Wood EDP", category: "beauty", price: 255,
        rating: 4.8, discountPercentage: 8,
        description: "Exotic oud wood, warm spices fragrance.",
        thumbnail: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop&q=80"
    },

    // ─── GAMING ───
    {
        id: 1028, title: "PlayStation 5 Slim", category: "gaming", price: 449,
        rating: 4.9, discountPercentage: 5,
        description: "Ultra HD Blu-ray, 1TB SSD, DualSense.",
        thumbnail: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1029, title: "Nintendo Switch OLED", category: "gaming", price: 349,
        rating: 4.8, discountPercentage: 10,
        description: "7-inch OLED screen, enhanced audio.",
        thumbnail: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1030, title: "Xbox Series X", category: "gaming", price: 499,
        rating: 4.7, discountPercentage: 8,
        description: "12 teraflops GPU, 4K gaming at 120fps.",
        thumbnail: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1031, title: "Razer DeathAdder V3 Pro", category: "gaming", price: 89,
        rating: 4.6, discountPercentage: 15,
        description: "63g ultralight, Focus Pro 30K sensor.",
        thumbnail: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop&q=80"
    },

    // ─── HOME & LIFESTYLE ───
    {
        id: 1032, title: "Philips Hue Smart Lights Kit", category: "home", price: 199,
        rating: 4.7, discountPercentage: 12,
        description: "16 million colors, voice control compatible.",
        thumbnail: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1033, title: "Nespresso Vertuo Next", category: "home", price: 159,
        rating: 4.5, discountPercentage: 20,
        description: "Centrifusion brewing, one-touch operation.",
        thumbnail: "https://images.unsplash.com/photo-1517705008128-361805f42e86?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1034, title: "Dyson V15 Detect", category: "home", price: 749,
        rating: 4.8, discountPercentage: 10,
        description: "Laser dust detection, HEPA filtration.",
        thumbnail: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1035, title: "Sonos Era 300", category: "home", price: 449,
        rating: 4.7, discountPercentage: 5,
        description: "Spatial audio, Dolby Atmos support.",
        thumbnail: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 1036, title: "Aesop Aromatique Candle", category: "home", price: 110,
        rating: 4.6, discountPercentage: 0,
        description: "Hand-poured soy wax, botanical scent.",
        thumbnail: "https://images.unsplash.com/photo-1572726729207-a78d6feb18d7?w=400&h=400&fit=crop&q=80"
    },
];
