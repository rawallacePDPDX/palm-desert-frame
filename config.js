window.APP_CONFIG = {
  appTitle: "Palm Desert Dashboard",
  heroTitle: "Heidi's Christmas Present",
  location: {
    name: "Palm Desert, CA",
    zip: "92211",
    // Coordinates for 92211 (used by the free, no-key Open-Meteo API)
    lat: 33.7689,
    lon: -116.3408
  },
  slideshowIntervalMs: 9000,
  highlightsIntervalMs: 7000,

  // Used whenever today is NOT inside one of the visitor date ranges below
  genericSlideshow: {
    label: "Palm Desert",
    folder: "photos/generic/",
    photos: [
      "IMG_1722.jpg"
    ]
  },

  // Static visitor schedule (dates use YYYY-MM-DD format)
  visitors: [
    {
      id: "siger-dible",
      name: "Siger / Dible Family",
      startDate: "2027-01-07",
      endDate: "2027-01-09",
      folder: "photos/siger-dible-2027-01-07/",
      photos: [
        "IMG_1709.jpg",
        "IMG_1716.jpg",
        "IMG_1717.jpg"
      ]
    },
    {
      id: "mattacheck",
      name: "Mattacheck",
      startDate: "2027-01-22",
      endDate: "2027-01-24",
      folder: "photos/mattacheck-2027-01-22/",
      photos: [
        "IMG_1663.jpg",
        "IMG_1666.jpg",
        "IMG_1669.jpg",
        "IMG_1671.jpg",
        "IMG_1673.jpg",
        "IMG_1681.jpg",
        "IMG_1684.jpg",
        "IMG_1685.jpg",
        "IMG_1688.jpg",
        "IMG_1692.jpg",
        "IMG_1694.jpg",
        "IMG_2923.jpg"
      ]
    },
    {
      id: "anderson",
      name: "Anderson",
      startDate: "2027-03-04",
      endDate: "2027-03-07",
      folder: "photos/anderson-2027-03-04/",
      photos: [
        "IMG_1901.jpg",
        "IMG_1903.jpg",
        "IMG_1910.jpg",
        "IMG_1914.jpg",
        "IMG_1916.jpg"
      ]
    }
  ],

  // Curated Discover Palm Desert highlights (past events are automatically hidden)
  highlights: [
    {
      title: "WildLights",
      venue: "The Living Desert Zoo & Gardens",
      startDate: "2026-11-24",
      endDate: "2026-12-30",
      time: "Nightly through Dec 30",
      category: "Holiday"
    },
    {
      title: "Magic of Lights",
      venue: "Empire Polo Club, Indio",
      startDate: "2026-11-20",
      endDate: "2027-01-02",
      time: "Nightly through Jan 2",
      category: "Holiday"
    },
    {
      title: "Agua Caliente Terraza Concert Series (Bon Jovi Tribute)",
      venue: "Agua Caliente Cathedral City",
      startDate: "2026-12-26",
      endDate: "2026-12-26",
      time: "Sat, Dec 26 · 8:00 PM",
      category: "Live Music"
    },
    {
      title: "The Phil Collins Experience",
      venue: "Agua Caliente Rancho Mirage",
      startDate: "2026-12-27",
      endDate: "2026-12-27",
      time: "Sun, Dec 27 · 5:00 PM",
      category: "Live Music"
    },
    {
      title: "Howie Mandel (Stand-Up Comedy)",
      venue: "McCallum Theatre, Palm Desert",
      startDate: "2026-12-27",
      endDate: "2026-12-27",
      time: "Sun, Dec 27 · 7:00 PM",
      category: "Comedy"
    },
    {
      title: "Michael Feinstein: Tribute to Tony Bennett",
      venue: "McCallum Theatre, Palm Desert",
      startDate: "2026-12-31",
      endDate: "2026-12-31",
      time: "Thu, Dec 31 · 7:00 PM",
      category: "NYE"
    },
    {
      title: "KC and the Sunshine Band",
      venue: "Agua Caliente Rancho Mirage",
      startDate: "2026-12-31",
      endDate: "2026-12-31",
      time: "Thu, Dec 31 · 8:00 PM",
      category: "NYE"
    },
    {
      title: "Totally Tubular Festival",
      venue: "Agua Caliente Rancho Mirage",
      startDate: "2027-01-01",
      endDate: "2027-01-01",
      time: "Fri, Jan 1 · 7:30 PM",
      category: "Live Music"
    },
    {
      title: "Art on Main Street",
      venue: "Old Town La Quinta",
      startDate: "2027-01-02",
      endDate: "2027-01-02",
      time: "Sat, Jan 2 · 9:00 AM–3:00 PM",
      category: "Arts"
    },
    {
      title: "Desert Mountains Art Faire",
      venue: "Santa Rosa & San Jacinto Visitor Center",
      startDate: "2027-01-02",
      endDate: "2027-01-02",
      time: "Sat, Jan 2 · 9:00 AM–3:30 PM",
      category: "Arts"
    },
    {
      title: "Sunday Polo Opening Season",
      venue: "Eldorado Polo Club, Indio",
      startDate: "2027-01-03",
      endDate: "2027-01-03",
      time: "Sun, Jan 3 · 12:00 PM",
      category: "Sports"
    },
    {
      title: "38th Annual Palm Springs Int'l Film Festival",
      venue: "Palm Springs",
      startDate: "2027-01-07",
      endDate: "2027-01-18",
      time: "Jan 7–18, 2027",
      category: "Festival"
    },
    {
      title: "Neil Berg's – The 70s",
      venue: "McCallum Theatre, Palm Desert",
      startDate: "2027-01-07",
      endDate: "2027-01-07",
      time: "Thu, Jan 7 · 3:00 PM",
      category: "Live Music"
    },
    {
      title: "El Paseo Cruise Nights",
      venue: "El Paseo, Palm Desert",
      startDate: "2027-01-08",
      endDate: "2027-01-08",
      time: "Fri, Jan 8 · 2:00–6:00 PM",
      category: "Community"
    },
    {
      title: "One Vision of Queen: Starring Marc Martel",
      venue: "Agua Caliente Rancho Mirage",
      startDate: "2027-01-08",
      endDate: "2027-01-08",
      time: "Fri, Jan 8 · 8:00 PM",
      category: "Live Music"
    },
    {
      title: "World Desert Day",
      venue: "The Living Desert Zoo & Gardens",
      startDate: "2027-01-09",
      endDate: "2027-01-09",
      time: "Sat, Jan 9 · 9:00 AM–1:00 PM",
      category: "Community"
    },
    {
      title: "The American Express PGA Golf Tournament",
      venue: "PGA West, La Quinta",
      startDate: "2027-01-18",
      endDate: "2027-01-24",
      time: "Jan 18–24, 2027",
      category: "Golf"
    }
  ]
};