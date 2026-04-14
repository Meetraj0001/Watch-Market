import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Product from "./models/Product.js";

const SALT_ROUNDS = 12;
const INR_PER_USD = 83;
const inr = (usd) => Math.round(usd * INR_PER_USD);

const products = [
  {
    name: "Royal Oak",
    brand: "Audemars Piguet",
    model: "39mm Jumbo",
    reference: "15202ST",
    category: "Automatic",
    price: inr(42000),
    stock: 1,
    imageUrl: "/images/royal-oak-watch.jpg",
    description:
      "The original luxury steel sports watch since 1972 — octagonal bezel, integrated bracelet, and tapisserie dial.",
  },
  {
    name: "Submariner Date",
    brand: "Rolex",
    model: "Submariner",
    reference: "Ref. 126610LN",
    category: "Automatic",
    price: inr(14250),
    stock: 3,
    imageUrl: "/images/rolex-sub.jpg",
    description: "Professional diver's watch with Cerachrom bezel and Chromalight display.",
  },
  {
    name: "Speedmaster Moonwatch",
    brand: "Omega",
    model: "Professional",
    reference: "Ref. 310.30.42.50.01.001",
    category: "Chronograph",
    price: inr(6650),
    stock: 8,
    imageUrl: "/images/omega-speed.jpg",
    description: "The legendary chronograph qualified by NASA for spaceflight.",
  },
  {
    name: "Nautilus 5711",
    brand: "Patek Philippe",
    model: "Nautilus",
    reference: "Ref. 5711/1A-010",
    category: "Automatic",
    price: inr(35000),
    stock: 2,
    imageUrl: "/images/patek-nautilus.jpg",
    description: "Ultra-slim sports elegance with horizontally embossed dial.",
  },
  {
    name: "Calatrava",
    brand: "Patek Philippe",
    model: "Dress",
    reference: "Ref. 5127",
    category: "Dress",
    price: inr(22000),
    stock: 4,
    imageUrl: "/images/patek-calatrava.jpg",
    description: "Timeless round case and minimalist dial for formal occasions.",
  },
  {
    name: "Overseas",
    brand: "Vacheron Constantin",
    model: "Overseas",
    reference: "4500V",
    category: "Automatic",
    price: inr(24800),
    stock: 3,
    imageUrl: "/images/vc-overseas.jpg",
    description: "Travel-ready luxury sports watch with interchangeable straps.",
  },
  {
    name: "Patrimony",
    brand: "Vacheron Constantin",
    model: "Patrimony",
    reference: "85180",
    category: "Dress",
    price: inr(19800),
    stock: 6,
    imageUrl: "/images/vc-patrimony.jpg",
    description: "Pure lines inspired by 1950s Vacheron models.",
  },
  {
    name: "Daytona",
    brand: "Rolex",
    model: "Cosmograph",
    reference: "Ref. 116500LN",
    category: "Chronograph",
    price: inr(18950),
    stock: 2,
    imageUrl: "/images/rolex-daytona.jpg",
    description: "Motorsport chronograph with tachymeter bezel.",
  },
  {
    name: "GMT-Master II",
    brand: "Rolex",
    model: "GMT",
    reference: "Ref. 126710BLNR",
    category: "Automatic",
    price: inr(11200),
    stock: 7,
    imageUrl: "/images/rolex-gmt.jpg",
    description: "Dual time zone travel watch with iconic blue and black bezel.",
  },
  {
    name: "Seamaster Diver 300M",
    brand: "Omega",
    model: "Seamaster",
    reference: "210.30.42.20.03.001",
    category: "Diver",
    price: inr(5200),
    stock: 12,
    imageUrl: "/images/omega-seamaster.jpg",
    description: "Wave-pattern dial and helium escape valve — ready for the depths.",
  },
  {
    name: "Royal Oak Offshore",
    brand: "Audemars Piguet",
    model: "ROO 44mm",
    reference: "26400SO",
    category: "Automatic",
    price: inr(28500),
    stock: 5,
    imageUrl: "/images/royal-oak-offshore.jpg",
    description:
      "Bold Offshore line — larger case, sport dial, and uncompromising presence on the wrist.",
  },
  {
    name: "Aquanaut",
    brand: "Patek Philippe",
    model: "Aquanaut",
    reference: "5167A",
    category: "Automatic",
    price: inr(28500),
    stock: 3,
    imageUrl: "/images/patek-aquanaut.jpg",
    description: "Modern geometric case with tropical composite strap.",
  },
  {
    name: "Planet Ocean",
    brand: "Omega",
    model: "Planet Ocean",
    reference: "215.30.44.21.01.001",
    category: "Diver",
    price: inr(6100),
    stock: 9,
    imageUrl: "/images/omega-po.jpg",
    description: "600m water resistance with Master Chronometer movement.",
  },
  {
    name: "Code 11.59",
    brand: "Audemars Piguet",
    model: "Code 11.59",
    reference: "15210OR",
    category: "Dress",
    price: inr(31200),
    stock: 4,
    imageUrl: "/images/ap-code.jpg",
    description: "Contemporary round case with complex lugs and smoked lacquer dial.",
  },
  {
    name: "Historiques",
    brand: "Vacheron Constantin",
    model: "Cornes de Vache",
    reference: "5000H",
    category: "Chronograph",
    price: inr(26800),
    stock: 2,
    imageUrl: "/images/vc-historiques.jpg",
    description: "Heritage chronograph with cow-horn lugs from the 1950s.",
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  await Product.deleteMany({});
  await User.deleteMany({ email: { $in: ["admin@michaelkros.com", "demo@example.com"] } });

  await Product.insertMany(products);

  const adminHash = await bcrypt.hash("Admin123!@#", SALT_ROUNDS);
  await User.create({
    firstName: "Michael",
    lastName: "Kros",
    email: "admin@michaelkros.com",
    password: adminHash,
    role: "admin",
  });

  const userHash = await bcrypt.hash("User123456!", SALT_ROUNDS);
  await User.create({
    firstName: "Demo",
    lastName: "Client",
    email: "demo@example.com",
    password: userHash,
    role: "user",
  });

  console.log("Seed complete.");
  console.log("Admin: admin@michaelkros.com / Admin123!@#");
  console.log("Demo user: demo@example.com / User123456!");
  await mongoose.disconnect();
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
