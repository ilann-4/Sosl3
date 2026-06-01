export const servicesData = {
  // WHAT WE'RE BEST AT - Core Specialties
  bestAt: [
    {
      id: 1,
      title: "Gorilla Trekking",
      icon: "🦍",
      image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800",
      description: "We are Rwanda's #1 gorilla trekking specialist with 98% success rate in gorilla sightings.",
      longDescription: "With over 10 years of experience and partnerships with Rwanda Development Board, we offer guaranteed permits and expert trackers. Our team has led over 5,000 successful treks with 98% gorilla sighting success rate. We provide personalized briefings, premium gear, and support porters to ensure your experience is unforgettable.",
      achievements: ["98% sighting success rate", "10+ years experience", "5000+ happy trekkers", "Best permits access"],
      price: "$1500 - $2000",
      duration: "Full day"
    },
    {
      id: 2,
      title: "Akagera Safari",
      icon: "🦁",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800",
      description: "Premier safari operator with exclusive access to prime wildlife viewing spots.",
      longDescription: "We're recognized as Akagera's top safari operator, offering exclusive night drives and walking safaris that other companies can't provide. Our guides know exactly where to find the Big Five, and we've maintained 100% lion and elephant sighting rate for 3 consecutive years.",
      achievements: ["100% lion sighting rate", "Exclusive night safaris", "Professional photography tours", "Conservation partners"],
      price: "$120 - $300",
      duration: "Half/Full day"
    },
    {
      id: 3,
      title: "Cultural Immersion",
      icon: "🏘️",
      image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=800",
      description: "Award-winning cultural experiences supporting local communities.",
      longDescription: "Voted 'Best Cultural Tour Operator' in Rwanda (2023, 2024). We've developed authentic partnerships with 15+ villages, creating sustainable tourism that directly benefits communities. Our cultural tours are immersive, respectful, and life-changing.",
      achievements: ["Best Cultural Tour 2023-24", "15+ village partnerships", "100% community-owned", "Authentic experiences"],
      price: "$50 - $100",
      duration: "3-6 hours"
    }
  ],

  // WHAT WE OFFER - Services & Packages
  whatWeOffer: [
    {
      id: 1,
      category: "Adventure Packages",
      icon: "🏔️",
      services: [
        {
          name: "Ultimate Rwanda Safari",
          image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600",
          description: "7-day complete experience covering gorillas, safari, chimps, and culture",
          includes: ["Gorilla trekking", "Akagera safari", "Chimpanzee trekking", "Lake Kivu boat cruise", "Cultural village visit", "5-star lodging"],
          price: "$3,500 per person",
          duration: "7 days / 6 nights"
        },
        {
          name: "Gorilla & Safari Express",
          image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600",
          description: "5-day adventure combining gorillas and Big Five safari",
          includes: ["Gorilla permit", "Akagera game drives", "Lake Ihema boat safari", "4x4 transport", "Luxury tented camp", "All meals"],
          price: "$2,200 per person",
          duration: "5 days / 4 nights"
        },
        {
          name: "Budget Gorilla Trek",
          image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600",
          description: "Affordable gorilla experience with comfortable basic accommodation",
          includes: ["Gorilla permit", "Basic lodging", "Transport", "Guide", "Packed lunch"],
          price: "$1,200 per person",
          duration: "3 days / 2 nights"
        }
      ]
    },
    {
      id: 2,
      category: "Day Tours",
      icon: "🚗",
      services: [
        {
          name: "Kigali City Discovery",
          image: "https://images.unsplash.com/photo-1578659242544-fa2eea5a1c5a?w=600",
          description: "Explore Rwanda's vibrant capital with local experts",
          includes: ["Genocide Memorial", "Kimironko Market", "Inema Arts Centre", "Local lunch", "Coffee tasting", "Hotel pickup"],
          price: "$60 per person",
          duration: "6 hours"
        },
        {
          name: "Nyungwe Canopy Walk",
          image: "https://images.unsplash.com/photo-1582727657635-c771002bdada?w=600",
          description: "Walk 50m above the rainforest floor",
          includes: ["Canopy walkway ticket", "Forest guide", "Waterfall hike", "Packed lunch", "Transport from hotel"],
          price: "$150 per person",
          duration: "8 hours"
        },
        {
          name: "Lake Kivu Sunset Cruise",
          image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
          description: "Romantic evening on Africa's 6th largest lake",
          includes: ["Private boat", "Sparkling wine", "Snacks", "Sunset photography", "Hotel transfer"],
          price: "$80 per person",
          duration: "3 hours"
        }
      ]
    },
    {
      id: 3,
      category: "Custom Tours",
      icon: "✏️",
      services: [
        {
          name: "Private Photography Safari",
          image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600",
          description: "Tailored for professional photographers with extended viewing time",
          includes: ["Private vehicle", "Professional photo guide", "Hide access", "Editing tips", "Portfolio review"],
          price: "Custom quote",
          duration: "Flexible"
        },
        {
          name: "Honeymoon Special",
          image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
          description: "Romantic getaway with luxury lodges and private experiences",
          includes: ["Luxury accommodation", "Private dinners", "Couples massage", "Sunset champagne cruise", "Special surprises"],
          price: "$4,500 per couple",
          duration: "8 days / 7 nights"
        },
        {
          name: "Family Adventure",
          image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=600",
          description: "Child-friendly tours with educational activities",
          includes: ["Family guides", "Kid-friendly meals", "Educational materials", "Flexible pacing", "Child discounts"],
          price: "Varies by group size",
          duration: "Flexible"
        }
      ]
    }
  ],

  // WHAT WE HAVE - Resources & Advantages
  whatWeHave: [
    {
      id: 1,
      title: "Expert Team",
      icon: "👥",
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600",
      description: "50+ certified local guides with years of experience",
      details: [
        "All guides are licensed by Rwanda Development Board",
        "Speak English, French, Spanish, German, Mandarin",
        "Specialized in wildlife, culture, history, and photography",
        "First-aid certified and wilderness survival trained",
        "Regular training updates on conservation and customer service"
      ],
      stats: "50+ guides | 15 languages | 98% satisfaction rate"
    },
    {
      id: 2,
      title: "Premium Fleet",
      icon: "🚙",
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600",
      description: "Modern 4x4 safari vehicles and luxury coaches",
      details: [
        "Customized Toyota Land Cruisers for safaris",
        "Pop-up roofs for optimal wildlife viewing",
        "Air-conditioned luxury buses for group tours",
        "WiFi equipped vehicles",
        "Regular maintenance and safety checks"
      ],
      stats: "25 vehicles | 4x4 capability | Free WiFi"
    },
    {
      id: 3,
      title: "Permit Guarantee",
      icon: "🎫",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600",
      description: "Guaranteed gorilla and chimpanzee permits",
      details: [
        "Direct partnerships with Rwanda Development Board",
        "Priority access to premium time slots",
        "Last-minute permit availability",
        "Money-back guarantee if permits unavailable",
        "Flexible rescheduling policy"
      ],
      stats: "100% permit success | 5+ years partnership"
    },
    {
      id: 4,
      title: "Luxury Accommodations",
      icon: "🏨",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
      description: "Hand-picked eco-lodges and luxury hotels",
      details: [
        "Partnerships with top lodges (Bisate, Singita, One&Only)",
        "Budget to ultra-luxury options available",
        "Eco-certified properties only",
        "Prime locations near parks",
        "Exclusive discounts for our clients"
      ],
      stats: "50+ properties | 15% average discount"
    },
    {
      id: 5,
      title: "24/7 Support",
      icon: "📞",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600",
      description: "Round-the-clock customer service and emergency support",
      details: [
        "24/7 English-speaking support line",
        "Emergency evacuation procedures",
        "Travel insurance assistance",
        "Real-time trip tracking",
        "Dedicated WhatsApp support group per tour"
      ],
      stats: "24/7 support | Response within 5 minutes"
    },
    {
      id: 6,
      title: "Conservation Partnerships",
      icon: "🌍",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600",
      description: "Supporting local communities and wildlife protection",
      details: [
        "$50 from every tour donated to conservation",
        "Employing former poachers as guides",
        "School building projects in local communities",
        "Anti-poaching unit sponsorship",
        "Tree planting initiative (10,000+ trees planted)"
      ],
      stats: "$50,000+ donated | 200+ trees monthly"
    }
  ],

  // WHY CHOOSE US - Additional Benefits
  whyChooseUs: [
    {
      id: 1,
      title: "Best Price Guarantee",
      icon: "💰",
      description: "We match any legitimate competitor's price and offer 5% discount"
    },
    {
      id: 2,
      title: "Free Cancellation",
      icon: "✅",
      description: "Full refund up to 14 days before tour, 50% up to 7 days"
    },
    {
      id: 3,
      title: "Sustainable Tourism",
      icon: "🌱",
      description: "Certified eco-tour operator with carbon offset program"
    },
    {
      id: 4,
      title: "Custom Itineraries",
      icon: "📋",
      description: "Tailor-made trips designed around your interests and budget"
    },
    {
      id: 5,
      title: "Travel Insurance Included",
      icon: "🛡️",
      description: "Comprehensive coverage for all our tours at no extra cost"
    },
    {
      id: 6,
      title: "Local Expertise",
      icon: "🧠",
      description: "Founded and operated by Rwandans with insider knowledge"
    }
  ]
}