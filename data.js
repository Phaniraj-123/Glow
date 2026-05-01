const categories = [
  { id: "all",          name: "All Products",  icon: "fa-solid fa-bag-shopping" },
  { id: "cleansers",    name: "Cleansers",     icon: "fa-solid fa-soap" },
  { id: "moisturizers", name: "Moisturizers",  icon: "fa-solid fa-droplet" },
  { id: "serums",       name: "Serums",        icon: "fa-solid fa-flask" },
  { id: "sunscreens",   name: "Sunscreens",    icon: "fa-solid fa-sun" },
  { id: "lipstick",     name: "Lipstick",      icon: "fa-solid fa-kiss-wink-heart" },
  { id: "facewash",     name: "Face Wash",     icon: "fa-solid fa-pump-soap" },
  { id: "masks",        name: "Face Masks",    icon: "fa-solid fa-mask-face" },
  { id: "eyecare",      name: "Eye Care",      icon: "fa-solid fa-eye" },
  { id: "haircare",     name: "Hair Care",     icon: "fa-solid fa-scissors" },
  { id: "fragrance",    name: "Fragrance",     icon: "fa-solid fa-spray-can-sparkles" },
  { id: "bodycare",     name: "Body Care",     icon: "fa-solid fa-bath" }
];

const products = [
  // Cleansers
  { id:1, category:"cleansers", name:"Hydrating Face Cleanser", price:24,
    img:"https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
    desc:"A gentle daily cleanser that removes impurities while keeping your skin's natural moisture intact. Infused with aloe vera and chamomile." },
  { id:2, category:"cleansers", name:"Charcoal Deep Cleanser", price:26,
    img:"https://images.unsplash.com/photo-1612817288484-6f916006741a?w=500",
    desc:"Activated charcoal cleanser that draws out toxins and unclogs pores for a refreshed feel." },

  // Moisturizers
  { id:3, category:"moisturizers", name:"Moisture Boost Cream", price:32,
    img:"https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=500",
    desc:"Lightweight moisturizer with hyaluronic acid, providing 24 hours of hydration to all skin types." },
  { id:4, category:"moisturizers", name:"Night Repair Cream", price:38,
    img:"https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=500",
    desc:"Restorative night cream with retinol & peptides for younger-looking skin by morning." },

  // Serums
  { id:5, category:"serums", name:"Vitamin C Serum", price:45,
    img:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500",
    desc:"Brightens skin tone, fades dark spots, and boosts collagen with 20% pure Vitamin C." },
  { id:6, category:"serums", name:"Hyaluronic Acid Serum", price:42,
    img:"https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=500",
    desc:"Plumps, hydrates and smooths fine lines instantly with multi-weight hyaluronic acid." },

  // Sunscreens
  { id:7, category:"sunscreens", name:"SPF 50 Sunscreen", price:28,
    img:"https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500",
    desc:"Broad-spectrum protection, non-greasy formula. Perfect for daily wear under makeup." },
  { id:8, category:"sunscreens", name:"Mineral Sun Cream SPF 30", price:25,
    img:"https://images.unsplash.com/photo-1592136957897-b2b6ca21e10d?w=500",
    desc:"Reef-safe mineral sunscreen with zinc oxide for sensitive skin." },

  // Lipstick
  { id:9, category:"lipstick", name:"Matte Velvet Lipstick - Rose", price:18,
    img:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500",
    desc:"Long-lasting matte lipstick with a velvety finish in a flattering rose shade." },
  { id:10, category:"lipstick", name:"Glossy Lip Tint - Berry", price:16,
    img:"https://images.unsplash.com/photo-1586495985096-787929b4a517?w=500",
    desc:"Hydrating lip tint with a juicy berry shade and glossy shine." },

  // Face Wash
  { id:11, category:"facewash", name:"Foaming Face Wash", price:15,
    img:"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500",
    desc:"Creamy foaming face wash that gently removes dirt and oil without drying." },
  { id:12, category:"facewash", name:"Tea Tree Face Wash", price:17,
    img:"https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500",
    desc:"Anti-acne face wash with tea tree oil to fight breakouts and soothe skin." },

  // Masks
  { id:13, category:"masks", name:"Clay Detox Mask", price:22,
    img:"https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=500",
    desc:"Purifying clay mask that pulls out impurities and refines pores in 10 minutes." },
  { id:14, category:"masks", name:"Hydrating Sheet Mask Pack", price:20,
    img:"https://images.unsplash.com/photo-1614859138253-1cdc8c8fe6c1?w=500",
    desc:"Pack of 5 hydrating sheet masks infused with hyaluronic acid and green tea." },

  // Eye Care
  { id:15, category:"eyecare", name:"Brightening Eye Cream", price:35,
    img:"https://images.unsplash.com/photo-1620916297893-fa48d2b3f2b5?w=500",
    desc:"Reduces dark circles and puffiness with caffeine and vitamin K complex." },
  { id:16, category:"eyecare", name:"Under-Eye Gel Patches", price:19,
    img:"https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=500",
    desc:"Cooling hydrogel patches that depuff tired eyes in just 15 minutes." },

  // Hair Care
  { id:17, category:"haircare", name:"Argan Oil Hair Serum", price:24,
    img:"https://images.unsplash.com/photo-1631730359585-43b5dd4f6d0a?w=500",
    desc:"Lightweight argan oil serum that tames frizz and adds glossy shine." },
  { id:18, category:"haircare", name:"Repair Shampoo & Conditioner", price:30,
    img:"https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=500",
    desc:"Restorative duo for damaged hair with keratin and biotin." },

  // Fragrance
  { id:19, category:"fragrance", name:"Rose Garden Eau de Parfum", price:55,
    img:"https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
    desc:"Floral perfume with notes of rose, jasmine, and sandalwood. Long-lasting." },
  { id:20, category:"fragrance", name:"Citrus Bloom Body Mist", price:22,
    img:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500",
    desc:"Refreshing body mist with notes of bergamot, lemon zest, and white musk." },

  // Body Care
  { id:21, category:"bodycare", name:"Shea Butter Body Lotion", price:20,
    img:"https://images.unsplash.com/photo-1608248511860-5f56d7b6a59c?w=500",
    desc:"Rich shea butter lotion that deeply moisturizes for 48 hours of softness." },
  { id:22, category:"bodycare", name:"Coffee Body Scrub", price:18,
    img:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500",
    desc:"Exfoliating coffee scrub that smooths skin and reduces cellulite appearance." }
];