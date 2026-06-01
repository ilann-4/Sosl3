// Full tourism data for all 5 regions with rich content
export const tourismData = {
  northern: {
    id: 'northern',
    name: 'Northern Province',
    tagline: 'Land of Volcanoes & Mountain Gorillas',
    heroImage: '../assets/volcanoes.jpg',
    description: 'Home to the legendary Volcanoes National Park, offering once-in-a-lifetime gorilla trekking experiences through misty bamboo forests.',
    places: [
      {
        id: 1,
        name: 'Volcanoes National Park',
        image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600',
        description: 'Trek through dense forests to encounter endangered mountain gorillas in their natural habitat. This park spans 160 sq km across five volcanic peaks.',
        activities: ['Gorilla Trekking', 'Golden Monkey Tracking', 'Volcano Hiking'],
        bestTime: 'June-September'
      },
      {
        id: 2,
        name: 'Musanze Caves',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600',
        description: '65-million-year-old lava caves stretching 2km underground. Fascinating rock formations and bat colonies make this a unique adventure.',
        activities: ['Cave Exploration', 'Geology Tours', 'Photography'],
        bestTime: 'Year-round'
      },
      {
        id: 3,
        name: 'Lake Burera',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600',
        description: 'Breathtaking twin lakes nestled among volcanic hills offering stunning sunrise views and peaceful canoe rides.',
        activities: ['Boat Cruises', 'Kayaking', 'Bird Watching'],
        bestTime: 'Dry season'
      },
      {
        id: 4,
        name: 'Ibyiwacu Cultural Village',
        image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=600',
        description: 'Former poachers now share traditional Rwandan culture through dance, storytelling, and craft making.',
        activities: ['Traditional Dance', 'Banana Beer Tasting', 'Craft Workshops'],
        bestTime: 'Year-round'
      }
    ],
    videos: [
      {
        id: 1,
        title: 'Gorilla Trekking Experience',
        url: 'https://www.youtube.com/embed/VIDEO_ID_1',
        thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_1/maxresdefault.jpg'
      },
      {
        id: 2,
        title: 'Northern Province Travel Guide',
        url: 'https://www.youtube.com/embed/VIDEO_ID_2',
        thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_2/maxresdefault.jpg'
      }
    ]
  },
  
  eastern: {
    id: 'eastern',
    name: 'Eastern Province',
    tagline: 'Savannah & Wildlife Adventures',
    heroImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200',
    description: 'Experience classic African safari with the Big Five in Akagera National Park, plus beautiful lakes and savannah plains.',
    places: [
      {
        id: 1,
        name: 'Akagera National Park',
        image: '../assets/volcanoes.jpg',
        description: 'Home to lions, elephants, rhinos, and over 500 bird species. This 1,122 sq km park offers incredible game drives and boat safaris.',
        activities: ['Game Drives', 'Boat Safaris', 'Night Safaris', 'Bird Watching'],
        bestTime: 'June-September'
      },
      {
        id: 2,
        name: 'Lake Ihema',
        image: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=600',
        description: 'Hippos and crocodiles abound in this beautiful lake within Akagera. Sunset boat tours offer spectacular views and wildlife encounters.',
        activities: ['Boat Tours', 'Hippo Watching', 'Sunset Cruises'],
        bestTime: 'Year-round'
      },
      {
        id: 3,
        name: 'Rwinkwavu Rolling Hills',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
        description: 'Panoramic views of endless green hills perfect for hiking and photography. Local communities welcome visitors for cultural experiences.',
        activities: ['Hiking', 'Photography', 'Cultural Tours'],
        bestTime: 'May-October'
      },
      {
        id: 4,
        name: 'Lake Muhazi',
        image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=600',
        description: 'Peaceful 65km lake ideal for weekend getaways. Kayak, fish, or simply relax at eco-lodges along the shore.',
        activities: ['Kayaking', 'Fishing', 'Picnicking', 'Bird Watching'],
        bestTime: 'Year-round'
      }
    ],
    videos: [
      {
        id: 1,
        title: 'Akagera Safari Adventure',
        url: 'https://www.youtube.com/embed/VIDEO_ID_3',
        thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_3/maxresdefault.jpg'
      }
    ]
  },
  
  western: {
    id: 'western',
    name: 'Western Province',
    tagline: 'Lake Kivu & Rainforests',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200',
    description: 'Discover Africa\'s sixth-largest lake, pristine rainforests, and the famous chimpanzee trekking in Nyungwe National Park.',
    places: [
      {
        id: 1,
        name: 'Lake Kivu',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600',
        description: 'One of Africa\'s Great Lakes, offering beautiful beaches, resort towns, and safe swimming. Perfect for water sports and relaxation.',
        activities: ['Swimming', 'Boat Cruises', 'Kayaking', 'Beach Relaxation'],
        bestTime: 'Year-round'
      },
      {
        id: 2,
        name: 'Nyungwe Forest National Park',
        image: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=600',
        description: 'Ancient montane rainforest home to 13 primate species including chimpanzees. The famous canopy walkway offers breathtaking views.',
        activities: ['Chimpanzee Trekking', 'Canopy Walk', 'Bird Watching', 'Waterfall Hikes'],
        bestTime: 'Dry season'
      },
      {
        id: 3,
        name: 'Gisenyi Beach',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600',
        description: 'Popular resort town with black sand beaches, vibrant nightlife, and stunning lake views. Congos Virunga mountains visible across the water.',
        activities: ['Swimming', 'Volleyball', 'Sunset Watching', 'Local Cuisine'],
        bestTime: 'December-February'
      },
      {
        id: 4,
        name: 'Rubavu Hot Springs',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600',
        description: 'Natural thermal springs believed to have healing properties. Relax in warm mineral waters while overlooking Lake Kivu.',
        activities: ['Thermal Baths', 'Relaxation', 'Picnicking'],
        bestTime: 'Year-round'
      }
    ],
    videos: [
      {
        id: 1,
        title: 'Lake Kivu & Nyungwe Forest',
        url: 'https://www.youtube.com/embed/VIDEO_ID_4',
        thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_4/maxresdefault.jpg'
      }
    ]
  },
  
  southern: {
    id: 'southern',
    name: 'Southern Province',
    tagline: 'Culture & Ancient History',
    heroImage: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200',
    description: 'Rich in history and culture, featuring the Royal Palace, ancient king\'s chambers, and the mesmerizing Nyanza King\'s Palace.',
    places: [
      {
        id: 1,
        name: 'King\'s Palace Museum (Nyanza)',
        image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600',
        description: 'Replica of the traditional royal palace with the famous Inyambo (sacred cows) that respond to traditional music.',
        activities: ['Historical Tours', 'Traditional Music', 'Cow Blessing Ceremony'],
        bestTime: 'Year-round'
      },
      {
        id: 2,
        name: 'National Museum of Rwanda',
        image: 'https://images.unsplash.com/photo-1566125882500-87e10f726cdc?w=600',
        description: 'One of East Africa\'s finest ethnographic museums showcasing Rwandan culture, history, and artifacts.',
        activities: ['Museum Tour', 'Cultural Exhibits', 'Photography'],
        bestTime: 'Year-round'
      },
      {
        id: 3,
        name: 'Murambi Genocide Memorial',
        image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600',
        description: 'Important historical site offering education about Rwanda\'s past and its journey of reconciliation.',
        activities: ['Educational Tours', 'Reflection', 'Historical Learning'],
        bestTime: 'Year-round'
      },
      {
        id: 4,
        name: 'Nyungwe Canopy Walk',
        image: 'https://images.unsplash.com/photo-1582727657635-c771002bdada?w=600',
        description: 'Walk 50 meters above the forest floor on a 200-meter suspension bridge. Stunning views and primate spotting opportunities.',
        activities: ['Canopy Walking', 'Forest Views', 'Monkey Spotting'],
        bestTime: 'Dry season'
      }
    ],
    videos: [
      {
        id: 1,
        title: 'Southern Province Cultural Tour',
        url: 'https://www.youtube.com/embed/VIDEO_ID_5',
        thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_5/maxresdefault.jpg'
      }
    ]
  },
  
  kigali: {
    id: 'kigali',
    name: 'Kigali City',
    tagline: 'Modern & Vibrant Capital',
    heroImage: 'https://images.unsplash.com/photo-1578659242544-fa2eea5a1c5a?w=1200',
    description: 'Africa\'s cleanest and most organized city, blending modernity with culture, amazing cuisine, and vibrant arts scene.',
    places: [
      {
        id: 1,
        name: 'Kigali Genocide Memorial',
        image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600',
        description: 'Powerful memorial and learning center honoring victims of the 1994 Genocide. Essential for understanding Rwanda\'s history.',
        activities: ['Educational Tours', 'Reflection Garden', 'Exhibit Viewing'],
        bestTime: 'Year-round'
      },
      {
        id: 2,
        name: 'Kimironko Market',
        image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600',
        description: 'Vibrant local market where you can buy fresh produce, fabrics, crafts, and experience daily Rwandan life.',
        activities: ['Shopping', 'Food Tasting', 'Cultural Experience', 'Bargaining'],
        bestTime: 'Morning hours'
      },
      {
        id: 3,
        name: 'Inema Arts Centre',
        image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600',
        description: 'Contemporary art gallery showcasing talented Rwandan artists. Offers art classes and live music events.',
        activities: ['Art Viewing', 'Art Classes', 'Live Music', 'Souvenir Shopping'],
        bestTime: 'Tuesday-Sunday'
      },
      {
        id: 4,
        name: 'Mount Kigali',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
        description: 'Highest point in Kigali offering panoramic 360-degree views of the entire city. Perfect for sunrise or sunset visits.',
        activities: ['Hiking', 'Photography', 'Picnicking', 'Sunset Viewing'],
        bestTime: 'Sunrise/Sunset'
      },
      {
        id: 5,
        name: 'Camp Kigali Belgian Memorial',
        image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600',
        description: 'Historical site commemorating Belgian peacekeepers. Beautiful gardens and important historical context.',
        activities: ['Historical Tours', 'Peaceful Walks', 'Photography'],
        bestTime: 'Year-round'
      }
    ],
    videos: [
      {
        id: 1,
        title: 'Kigali City Tour',
        url: 'https://www.youtube.com/embed/VIDEO_ID_6',
        thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_6/maxresdefault.jpg'
      }
    ]
  }
};