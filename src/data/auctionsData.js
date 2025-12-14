const sampleAuctions = [
  // SCHEDULED - 4 auctions
  {
    id: 1,
    name: "2023 Tesla Model S Plaid",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&h=600&fit=crop",
    basePrice: 89990,
    currentBid: 89990,
    status: "scheduled",
    startTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
    description: "Tri-motor AWD, 1020hp, 0-60 in 1.99s, Autopilot included",
    views: 3456,
    watchers: 234,
    featured: true
  },
  {
    id: 2,
    name: "2022 BMW M4 Competition",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop",
    basePrice: 72000,
    currentBid: 72000,
    status: "scheduled",
    startTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString(),
    description: "503hp inline-6, carbon fiber package, M xDrive AWD",
    views: 2134,
    watchers: 156
  },
  {
    id: 3,
    name: "2023 Lexus LC 500",
    image: "https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&h=600&fit=crop",
    basePrice: 95000,
    currentBid: 95000,
    status: "scheduled",
    startTime: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 11 * 24 * 60 * 60 * 1000).toISOString(),
    description: "471hp V8, luxury grand tourer, stunning Japanese craftsmanship",
    views: 1876,
    watchers: 98
  },


  // UPCOMING - 4 auctions
  {
    id: 4,
    name: "2023 Mercedes-AMG GT Black Series",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop",
    basePrice: 325000,
    currentBid: 325000,
    status: "upcoming",
    startTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 26 * 60 * 60 * 1000).toISOString(),
    description: "720hp twin-turbo V8, track-focused hypercar",
    views: 8921,
    watchers: 567,
    featured: true
  },

  {
    id: 6,
    name: "2023 McLaren 720S Spider",
    image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800&h=600&fit=crop",
    basePrice: 315000,
    currentBid: 315000,
    status: "upcoming",
    startTime: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 32 * 60 * 60 * 1000).toISOString(),
    description: "710hp twin-turbo V8, retractable hardtop, carbon fiber monocoque",
    views: 6234,
    watchers: 421,
    featured: true
  },
  {
    id: 14,
    name: "2022 Bentley Continental GT",
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&h=600&fit=crop",
    basePrice: 230000,
    currentBid: 230000,
    status: "upcoming",
    startTime: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 34 * 60 * 60 * 1000).toISOString(),
    description: "626hp W12, handcrafted luxury, quilted leather interior",
    views: 4567,
    watchers: 298
  },

  // LIVE - 4 auctions

  {
    id: 8,
    name: "2023 Cadillac CT5-V Blackwing",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop",
    basePrice: 89000,
    currentBid: 96500,
    status: "live",
    startTime: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString(),
    description: "668hp supercharged V8, manual transmission, track-ready sedan",
    views: 3456,
    watchers: 223,
    bidCount: 42,
    featured: true
  },
  {
    id: 9,
    name: "2023 Acura NSX Type S",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop",
    basePrice: 169000,
    currentBid: 182500,
    status: "live",
    startTime: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    description: "600hp hybrid powertrain, AWD, final edition Japanese supercar",
    views: 4567,
    watchers: 289,
    bidCount: 53
  },
  {
    id: 15,
    name: "2023 Genesis G90",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=600&fit=crop",
    basePrice: 89000,
    currentBid: 94000,
    status: "live",
    startTime: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 0.5 * 60 * 60 * 1000).toISOString(),
    description: "375hp twin-turbo V6, luxury flagship sedan, cutting-edge tech",
    views: 2234,
    watchers: 156,
    bidCount: 38
  },

  // COMPLETED - 4 auctions
  {
    id: 10,
    name: "2022 Alfa Romeo Giulia Quadrifoglio",
    image: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=800&h=600&fit=crop",
    basePrice: 78000,
    currentBid: 85000,
    status: "completed",
    startTime: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    description: "505hp twin-turbo V6, carbon fiber components, Italian sports sedan",
    views: 4456,
    watchers: 289,
    soldPrice: 85000
  },
  {
    id: 11,
    name: "2023 Lincoln Navigator Black Label",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=600&fit=crop",
    basePrice: 105000,
    currentBid: 112500,
    status: "completed",
    startTime: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    description: "450hp twin-turbo V6, luxury SUV, premium interior craftsmanship",
    views: 3234,
    watchers: 178,
    soldPrice: 112500
  },
  {
    id: 12,
    name: "2023 Range Rover Sport SVR",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop",
    basePrice: 115000,
    currentBid: 125000,
    status: "completed",
    startTime: new Date(Date.now() - 96 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
    description: "575hp supercharged V8, performance SUV, British luxury",
    views: 5234,
    watchers: 345,
    soldPrice: 125000
  },

];

export default sampleAuctions;