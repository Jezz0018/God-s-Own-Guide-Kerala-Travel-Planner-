const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.weatherCache.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.rating.deleteMany();
  await prisma.trip.deleteMany();
  await prisma.hotel.deleteMany();
  await prisma.restaurant.deleteMany();
  await prisma.attraction.deleteMany();
  await prisma.destination.deleteMany();
  await prisma.user.deleteMany();

  console.log('Cleared existing data.');

  const destinations = [
    {
      name: 'Munnar',
      category: 'Hill Station',
      description: 'Lush tea plantations, misty mountains, and the serene Eravikulam National Park.',
      averageCost: 5000,
      bestSeason: 'Sept - March',
      rating: 4.8,
      latitude: 10.0889,
      longitude: 77.0595,
      imageUrl: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800&q=80'
    },
    {
      name: 'Kochi',
      category: 'City/Coastal',
      description: 'A historic port city with Chinese fishing nets and colonial architecture.',
      averageCost: 4000,
      bestSeason: 'Oct - Feb',
      rating: 4.6,
      latitude: 9.9312,
      longitude: 76.2673,
      imageUrl: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80'
    },
    {
      name: 'Alappuzha',
      category: 'Backwaters',
      description: 'The Venice of the East, famous for houseboat cruises.',
      averageCost: 6000,
      bestSeason: 'Nov - Feb',
      rating: 4.7,
      latitude: 9.4981,
      longitude: 76.3329,
      imageUrl: 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=800&q=80'
    },
    {
      name: 'Thiruvananthapuram',
      category: 'City/Culture',
      description: 'The capital city, home to the magnificent Sree Padmanabhaswamy Temple and pristine beaches.',
      averageCost: 4500,
      bestSeason: 'Oct - March',
      rating: 4.7,
      latitude: 8.5241,
      longitude: 76.9366,
      imageUrl: 'https://images.unsplash.com/photo-1542152632-45e0f52f3609?w=800&q=80',
      attractions: [
        { name: 'Sree Padmanabhaswamy Temple', description: 'World\'s richest temple with ancient Dravidian architecture.', entryFee: 0, openingTime: '03:30 AM', closingTime: '07:30 PM', latitude: 8.4830, longitude: 76.9435 },
        { name: 'Napier Museum', description: 'Art and natural history museum with unique architecture.', entryFee: 20, openingTime: '10:00 AM', closingTime: '04:45 PM', latitude: 8.5085, longitude: 76.9535 }
      ],
      hotels: [
        { name: 'The Taj Gateway', pricePerNight: 11000, rating: 4.7, address: 'Premium', contact: 'Verified' },
        { name: 'Hycinth Hotels', pricePerNight: 4000, rating: 4.5, address: 'Moderate', contact: 'Verified' },
        { name: 'Keys Select by Lemon Tree', pricePerNight: 2500, rating: 4.2, address: 'Budget', contact: 'Verified' }
      ],
      restaurants: [{ name: 'Villa Maya', cuisine: 'Fine Dining Kerala', rating: 4.8, priceRange: '₹2000 for two', address: 'Enchakkal' }]
    },
    {
      name: 'Jatayu Earth Center',
      category: 'Adventure',
      description: 'Home to the world\'s largest bird sculpture, dedicated to the legendary Jatayu.',
      averageCost: 3500,
      bestSeason: 'Oct - March',
      rating: 4.9,
      latitude: 8.8778,
      longitude: 76.8622,
      imageUrl: 'https://images.unsplash.com/photo-1626082895617-2c6de3476483?w=800&q=80',
      attractions: [
        { name: 'Jatayu Sculpture', description: 'Gigantic concrete bird sculpture on a hill top.', entryFee: 400, openingTime: '09:00 AM', closingTime: '05:30 PM', latitude: 8.8778, longitude: 76.8622 }
      ],
      hotels: [
        { name: 'Hotel Raviz Kollam', pricePerNight: 9000, rating: 4.7, address: 'Premium', contact: 'Verified' },
        { name: 'Nani Hotels', pricePerNight: 2800, rating: 4.1, address: 'Budget', contact: 'Verified' }
      ],
      restaurants: [{ name: 'Jatayu Hill Cafe', cuisine: 'Snacks', rating: 4.0, priceRange: '₹400 for two', address: 'Center' }]
    },
    {
      name: 'Kumarakom',
      category: 'Backwaters',
      description: 'A cluster of little islands on the Vembanad Lake, famous for its bird sanctuary.',
      averageCost: 7000,
      bestSeason: 'Sept - March',
      rating: 4.7,
      latitude: 9.5916,
      longitude: 76.4300,
      imageUrl: 'https://images.unsplash.com/photo-1590510324003-f2e427636144?w=800&q=80',
      attractions: [
        { name: 'Kumarakom Bird Sanctuary', description: 'Seasonal home to migratory birds.', entryFee: 50, openingTime: '06:00 AM', closingTime: '05:00 PM', latitude: 9.6200, longitude: 76.4500 }
      ],
      hotels: [
        { name: 'Kumarakom Lake Resort', pricePerNight: 15000, rating: 4.9, address: 'Premium', contact: 'Verified' }
      ],
      restaurants: [{ name: 'The Waterside', cuisine: 'Continental', rating: 4.5, priceRange: '₹1200 for two', address: 'Resort' }]
    },
    {
      name: 'Kozhikode',
      category: 'City/Coastal',
      description: 'Famous for its historic beach, traditional Halwa, and Malabar Biryani.',
      averageCost: 3500,
      bestSeason: 'Oct - Feb',
      rating: 4.6,
      latitude: 11.2588,
      longitude: 75.7804,
      imageUrl: 'https://images.unsplash.com/photo-1589982840479-08a3a2901111?w=800&q=80',
      attractions: [
        { name: 'Kozhikode Beach', description: 'Historic beach with old lighthouse.', entryFee: 0, openingTime: '24 Hours', closingTime: '24 Hours', latitude: 11.2612, longitude: 75.7695 }
      ],
      hotels: [
        { name: 'The Raviz Kadavu', pricePerNight: 9500, rating: 4.7, address: 'Premium', contact: 'Verified' }
      ],
      restaurants: [{ name: 'Paragon Restaurant', cuisine: 'Malabar Biryani', rating: 4.9, priceRange: '₹800 for two', address: 'Calicut' }]
    },
    {
      name: 'Munroe Island',
      category: 'Backwaters',
      description: 'A cluster of 8 islands known for its narrow canals and serene rural charm.',
      averageCost: 3000,
      bestSeason: 'Oct - March',
      rating: 4.8,
      latitude: 8.9950,
      longitude: 76.6125,
      imageUrl: 'https://images.unsplash.com/photo-1593693411515-c202e974243c?w=800&q=80',
      attractions: [
        { name: 'Munroe Canal Cruise', description: 'Canoe trip through narrow mangrove canals.', entryFee: 500, openingTime: '06:00 AM', closingTime: '06:30 PM', latitude: 8.9950, longitude: 76.6125 }
      ],
      hotels: [
        { name: 'Munroe Island Lake Resort', pricePerNight: 4500, rating: 4.6, address: 'Moderate', contact: 'Verified' }
      ],
      restaurants: [{ name: 'Island Meals', cuisine: 'Kerala Seafood', rating: 4.8, priceRange: '₹300 for two', address: 'Island' }]
    },
    {
      name: 'Wayanad',
      category: 'Nature/Wildlife',
      description: 'Dense forests and ancient caves in the Western Ghats.',
      averageCost: 4500,
      bestSeason: 'Oct - May',
      rating: 4.7,
      latitude: 11.6854,
      longitude: 76.1320,
      imageUrl: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?w=800&q=80'
    },
    {
      name: 'Athirappilly',
      category: 'Waterfalls',
      description: 'The largest waterfall in Kerala, the Niagara of India.',
      averageCost: 2000,
      bestSeason: 'Sept - Jan',
      rating: 4.9,
      latitude: 10.2851,
      longitude: 76.5698,
      imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80'
    },
    {
      name: 'Guruvayur',
      category: 'Pilgrimage',
      description: 'The spiritual home of the historic Sree Krishna Temple.',
      averageCost: 2500,
      bestSeason: 'Year Round',
      rating: 4.8,
      latitude: 10.5946,
      longitude: 76.0335,
      imageUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80'
    },
    {
      name: 'Varkala',
      category: 'Beach',
      description: 'Unique red cliffs overlooking the Arabian Sea.',
      averageCost: 3000,
      bestSeason: 'Oct - March',
      rating: 4.7,
      latitude: 8.7379,
      longitude: 76.7032,
      imageUrl: 'https://images.unsplash.com/photo-1544198365-f5d60b6d8190?w=800&q=80'
    },
    {
      name: 'Kovalam',
      category: 'Beach',
      description: 'Internationally renowned crescent-shaped beaches.',
      averageCost: 4500,
      bestSeason: 'Sept - March',
      rating: 4.6,
      latitude: 8.4004,
      longitude: 76.9787,
      imageUrl: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800&q=80'
    },
    {
      name: 'Thekkady',
      category: 'Wildlife',
      description: 'Home to Periyar National Park.',
      averageCost: 5500,
      bestSeason: 'Oct - Feb',
      rating: 4.6,
      latitude: 9.6031,
      longitude: 77.1615,
      imageUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80'
    },
    {
      name: 'Vagamon',
      category: 'Hill Station',
      description: 'Rolling green meadows and pine forests.',
      averageCost: 3500,
      bestSeason: 'Dec - May',
      rating: 4.5,
      latitude: 9.6922,
      longitude: 76.9061,
      imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80'
    }
  ];

  for (const d of destinations) {
    const { attractions, hotels, restaurants, ...destData } = d;
    await prisma.destination.create({
      data: {
        ...destData,
        state: 'Kerala',
        city: d.name,
        attractions: { create: attractions || [] },
        hotels: { create: hotels || [] },
        restaurants: { create: restaurants || [] }
      }
    });
  }

  console.log('Seed data restored with unique images for new destinations.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
