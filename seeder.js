const mongoose = require('mongoose');
const dotenv   = require('dotenv');
dotenv.config();

const User    = require('./models/User');
const Product = require('./models/Product');
const Order   = require('./models/Order');
const Cart    = require('./models/Cart');

const users = [
  { name: 'Admin User',  email: 'admin@regno.com',  password: 'admin123',  role: 'admin' },
  { name: 'John Doe',    email: 'john@example.com',  password: 'test1234',  role: 'user'  },
];

const products = [
  { name:'Oxford Slim Shirt',   slug:'oxford-slim-shirt',     category:'Formal',      price:1899, originalPrice:2499, badge:'new',        description:'Premium cotton Oxford shirt with slim cut. Perfect for boardrooms and formal events.', color:'White', material:'100% Cotton', sizes:[{size:'S',stock:10},{size:'M',stock:15},{size:'L',stock:8},{size:'XL',stock:5}], isFeatured:true  },
  { name:'Tailored Wool Blazer', slug:'tailored-wool-blazer',     category:'Formal',      price:5499, originalPrice:0,    badge:'',           description:'Classic wool blazer with modern tailoring. A wardrobe essential for every man.', color:'Navy Blue', material:'Wool Blend', sizes:[{size:'M',stock:6},{size:'L',stock:9},{size:'XL',stock:4}], isFeatured:true  },
  { name:'Linen Summer Trousers', slug:'linen-summer-trousers',   category:'Casual',      price:2199, originalPrice:2799, badge:'sale',       description:'Breathable linen trousers for the summer. Easy fit, effortless style.', color:'Beige', material:'Pure Linen', sizes:[{size:'M',stock:12},{size:'L',stock:10},{size:'XL',stock:8}], isFeatured:false },
  { name:'Merino Polo Shirt',  slug:'merino-polo-shirt',     category:'Casual',      price:1599, originalPrice:0,    badge:'new',        description:'Luxury merino wool polo. Light, breathable, and unbeatable comfort.', color:'Charcoal', material:'Merino Wool', sizes:[{size:'S',stock:14},{size:'M',stock:20},{size:'L',stock:10}], isFeatured:true  },
  { name:'Performance Track Jacket',slug: 'performance-track-jacket',category:'Sport',       price:3299, originalPrice:3999, badge:'sale',       description:'Technical track jacket with moisture-wicking fabric and gold accent zippers.', color:'Black/Gold', material:'Polyester', sizes:[{size:'S',stock:8},{size:'M',stock:12},{size:'L',stock:7},{size:'XL',stock:3}], isFeatured:false },
  { name:'Classic Chino Pants', slug: 'classic-chino-pants',    category:'Casual',      price:1799, originalPrice:0,    badge:'',           description:'Timeless chino trousers that go with everything. Slim fit, stone color.', color:'Stone', material:'Stretch Cotton', sizes:[{size:'M',stock:15},{size:'L',stock:18},{size:'XL',stock:10}], isFeatured:false },
  { name:'Italian Leather Belt',  slug:'italian-leather-belt',   category:'Accessories', price:1299, originalPrice:0,    badge:'new',        description:'Hand-crafted Italian leather belt. Gold buckle. Pairs with any formal outfit.', color:'Tan Brown', material:'Genuine Leather', sizes:[{size:'Free',stock:30}], isFeatured:false },
  { name:'Double-Breasted Suit', slug:'double-breasted-suit',    category:'Formal',      price:8999, originalPrice:10999,badge:'sale',       description:'Full double-breasted suit set. Includes jacket and trousers. Charcoal grey — powerfully elegant.', color:'Charcoal Grey', material:'Wool/Poly Blend', sizes:[{size:'M',stock:4},{size:'L',stock:6},{size:'XL',stock:3}], isFeatured:true  },
  { name:'Heritage Wool Overcoat',slug: 'heritage-wool-overcoat',  category:'Formal',      price:7499, originalPrice:9000, badge:'bestseller', description:'A statement overcoat crafted from heritage wool. Wear it and own the room.', color:'Camel', material:'Heritage Wool', sizes:[{size:'M',stock:5},{size:'L',stock:7},{size:'XL',stock:2}], isFeatured:true  },
  { name:'Slim Oxford Trousers',  slug:'slim-oxford-trousers',   category:'Formal',      price:2299, originalPrice:0,    badge:'bestseller', description:'Slim-cut Oxford trousers. Pairs perfectly with our Oxford shirts.', color:'Black', material:'Oxford Weave', sizes:[{size:'M',stock:10},{size:'L',stock:14},{size:'XL',stock:8}], isFeatured:false },
  { name:'Cashmere Turtleneck',  slug:'cashmere-turtleneck',    category:'Casual',      price:3899, originalPrice:4500, badge:'bestseller', description:"Pure cashmere turtleneck for refined casual looks. Incredibly soft.", color:'Cream', material:'100% Cashmere', sizes:[{size:'S',stock:6},{size:'M',stock:9},{size:'L',stock:5}], isFeatured:true  },
  { name:'Silk Formal Tie Set',  slug: 'silk-formal-tie-set',   category:'Accessories', price:1499, originalPrice:1999, badge:'bestseller', description:"3-piece silk tie gift set. Navy, burgundy, and gold. A complete gentleman's set.", color:'Multi', material:'Pure Silk', sizes:[{size:'Free',stock:40}], isFeatured:false },
  { name:'Athletic Running Shorts', slug:'athletic-running-shorts', category:'Sport',       price:999,  originalPrice:1299, badge:'sale',       description:'Lightweight running shorts with built-in liner and side pockets.', color:'Grey', material:'Polyester', sizes:[{size:'S',stock:20},{size:'M',stock:25},{size:'L',stock:18}], isFeatured:false },
  { name:'Canvas Tote Bag',       slug:'canvas-tote-bag',    category:'Accessories', price:799,  originalPrice:0,    badge:'new',        description:'Heavy-duty canvas tote with leather handles. REGNO embossed logo.', color:'Khaki', material:'Canvas/Leather', sizes:[{size:'Free',stock:50}], isFeatured:false },
  { name:'French Terry Hoodie',  slug:'french-terry-hoodie',     category:'Casual',      price:2499, originalPrice:2999, badge:'sale',       description:'Premium French terry hoodie. Brushed interior for ultimate comfort.', color:'Navy', material:'French Terry Cotton', sizes:[{size:'S',stock:8},{size:'M',stock:16},{size:'L',stock:12},{size:'XL',stock:6}], isFeatured:false },
  { name:'Compression Training Tee', slug:'compression-training-tee' ,category:'Sport',       price:1199, originalPrice:0,    badge:'new',        description:'Compression-fit training tee with REGNO gold logo. Moisture-wicking.', color:'Black', material:'Nylon/Spandex', sizes:[{size:'S',stock:15},{size:'M',stock:20},{size:'L',stock:10}], isFeatured:false },
];

const seedDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to DB for seeding...');

  await Order.deleteMany();
  await Cart.deleteMany();
  await Product.deleteMany();
  await User.deleteMany();

  const createdUsers = await User.insertMany(users);
  console.log(`✅ ${createdUsers.length} users seeded`);

  const createdProducts = await Product.insertMany(products);
  console.log(`✅ ${createdProducts.length} products seeded`);

  console.log('\n🎉 Database seeded successfully!');
  console.log('Admin login: admin@regno.com / admin123');
  console.log('User login:  john@example.com / test1234');
  process.exit(0);
};

seedDB().catch(err => { console.error(err); process.exit(1); });
