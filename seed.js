const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const User = require('./models/User');
const Supplier = require('./models/Supplier');
const Product = require('./models/Product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/product_supplier_auth_db';

async function seed(){
  await mongoose.connect(MONGO_URI);
  await User.deleteMany({});
  await Supplier.deleteMany({});
  await Product.deleteMany({});

  const u = new User({ username:'admin', password:'123456', email:'admin@example.com', phone:'0123456', role:'admin' });
  await u.save();
  const s1 = await Supplier.create({ name:'ABC Supply', address:'Hanoi', phone:'0123' });
  const s2 = await Supplier.create({ name:'Best Goods', address:'HCM', phone:'0987' });
  await Product.create({ name:'Phone X', price:799, quantity:10, supplier: s1._id });
  await Product.create({ name:'Cable Y', price:9.99, quantity:200, supplier: s2._id });
  console.log('Seed done');
  process.exit(0);
}

seed().catch(err=>{console.error(err); process.exit(1)});
