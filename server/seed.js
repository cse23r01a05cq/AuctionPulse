const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Auction = require('./models/Auction');
const Bid = require('./models/Bid');
const Notification = require('./models/Notification');
const Watchlist = require('./models/Watchlist');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/actionpulse');
    console.log('[Seed] Connected to MongoDB');

    // Clear existing data
    await User.deleteMany();
    await Auction.deleteMany();
    await Bid.deleteMany();
    await Notification.deleteMany();
    await Watchlist.deleteMany();

    console.log('[Seed] Cleared database collections');

    // Create Demo Users
    const user1 = await User.create({
      name: 'Alex Vance',
      email: 'alex@example.com',
      password: 'password123',
      bio: 'Luxury car & real estate collector',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    });

    const user2 = await User.create({
      name: 'Sophia Martinez',
      email: 'sophia@example.com',
      password: 'password123',
      bio: 'Tech enthusiast & vintage watches hunter',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300',
    });

    const user3 = await User.create({
      name: 'Marcus Chen',
      email: 'marcus@example.com',
      password: 'password123',
      bio: 'Art & rare collectibles trader',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    });

    console.log('[Seed] Created demo users');

    const now = new Date();
    const in2Days = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000);
    const in5Days = new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000);
    const in7Days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const in10Hours = new Date(now.getTime() + 10 * 60 * 60 * 1000);

    // Create Sample Auctions
    const auctionsData = [
      {
        title: 'Modern Waterfront Penthouse Villa',
        description: 'Luxury 4-bedroom panoramic oceanfront penthouse featuring private infinity pool, floor-to-ceiling smart glass, smart home automation, and 360-degree harbor views.',
        category: 'Real Estate',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1000',
        startingPrice: 1250000,
        currentBid: 1420000,
        seller: user1._id,
        highestBidder: user2._id,
        startTime: now,
        endTime: in7Days,
        bidCount: 5,
        status: 'active',
      },
      {
        title: '2023 Porsche 911 GT3 RS Coupe',
        description: 'Weissach Package, Guards Red finish, under 1,200 miles. Ceramic composite brakes, carbon bucket seats, launch control, full paint protection film.',
        category: 'Vehicles',
        image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1000',
        startingPrice: 210000,
        currentBid: 245000,
        seller: user1._id,
        highestBidder: user3._id,
        startTime: now,
        endTime: in2Days,
        bidCount: 8,
        status: 'active',
      },
      {
        title: 'Apple Studio Display XDR 32" Pro Monitor',
        description: 'Brand new sealed in box Apple Pro Display XDR 6K Retina workstation monitor with Pro Stand included. 1600 nits peak brightness.',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=1000',
        startingPrice: 3200,
        currentBid: 3850,
        seller: user2._id,
        highestBidder: user1._id,
        startTime: now,
        endTime: in10Hours,
        bidCount: 6,
        status: 'active',
      },
      {
        title: 'Vintage Rolex Submariner 1968 (Ref 5513)',
        description: 'Authentic 1968 Rolex Submariner Matte Dial Ref 5513 with original patina hour markers, tritium hands, and original oyster bracelet.',
        category: 'Collectibles',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1000',
        startingPrice: 12000,
        currentBid: 15400,
        seller: user3._id,
        highestBidder: user2._id,
        startTime: now,
        endTime: in5Days,
        bidCount: 12,
        status: 'active',
      },
      {
        title: 'Italian Handcrafted Leather Sectional Sofa',
        description: 'Premium top-grain cognac leather sectional with adjustable power headrests and integrated wireless charging stations.',
        category: 'Furniture',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000',
        startingPrice: 2800,
        currentBid: 3200,
        seller: user2._id,
        highestBidder: user3._id,
        startTime: now,
        endTime: in5Days,
        bidCount: 4,
        status: 'active',
      },
      {
        title: 'De\'Longhi La Specialista Maestro Espresso Machine',
        description: 'Commercial-grade dual heating system, sensor grinding technology, dynamic pre-infusion, and cold extraction technology.',
        category: 'Home Appliances',
        image: 'https://images.unsplash.com/photo-1517668808822-9ebe02f2a698?auto=format&fit=crop&q=80&w=1000',
        startingPrice: 850,
        currentBid: 1100,
        seller: user3._id,
        highestBidder: user1._id,
        startTime: now,
        endTime: in2Days,
        bidCount: 3,
        status: 'active',
      },
      {
        title: 'Limited Edition Designer Trench Coat',
        description: 'Exclusive runway piece crafted from water-resistant gabardine with horn buttons and silk monogram lining.',
        category: 'Fashion',
        image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&q=80&w=1000',
        startingPrice: 950,
        currentBid: 1200,
        seller: user1._id,
        highestBidder: user2._id,
        startTime: now,
        endTime: in5Days,
        bidCount: 4,
        status: 'active',
      },
      {
        title: 'Rare Signed 1st Edition Classic Literature Set',
        description: 'Set of 3 hardbound leather classics with gold leaf embossing and original author signatures authenticated by PSA.',
        category: 'Collectibles',
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=1000',
        startingPrice: 4500,
        currentBid: 5200,
        seller: user3._id,
        highestBidder: user1._id,
        startTime: now,
        endTime: in7Days,
        bidCount: 5,
        status: 'active',
      },
    ];

    const createdAuctions = await Auction.insertMany(auctionsData);
    console.log(`[Seed] Created ${createdAuctions.length} sample auctions`);

    // Create Initial Bids for Porsche
    const porscheAuction = createdAuctions[1];
    await Bid.create([
      { auction: porscheAuction._id, bidder: user2._id, amount: 220000 },
      { auction: porscheAuction._id, bidder: user3._id, amount: 235000 },
      { auction: porscheAuction._id, bidder: user3._id, amount: 245000 },
    ]);

    // Create Initial Bids for Rolex
    const rolexAuction = createdAuctions[3];
    await Bid.create([
      { auction: rolexAuction._id, bidder: user1._id, amount: 135000 },
      { auction: rolexAuction._id, bidder: user2._id, amount: 15400 },
    ]);

    // Create Watchlist entries
    await Watchlist.create([
      { user: user1._id, auction: createdAuctions[1]._id },
      { user: user1._id, auction: createdAuctions[3]._id },
      { user: user2._id, auction: createdAuctions[0]._id },
    ]);

    // Create initial notification
    await Notification.create({
      user: user1._id,
      title: 'Welcome to ActionPulse!',
      message: 'Explore multi-category live auctions and start bidding today.',
      type: 'system',
    });

    console.log('[Seed] Database seeding completed successfully!');
    console.log('--------------------------------------------------');
    console.log('Demo Credentials:');
    console.log('1. User: alex@example.com / password123');
    console.log('2. User: sophia@example.com / password123');
    console.log('3. User: marcus@example.com / password123');
    console.log('--------------------------------------------------');
    process.exit(0);
  } catch (error) {
    console.error(`[Seed] Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
