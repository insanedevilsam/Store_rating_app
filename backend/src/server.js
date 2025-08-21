const express = require("express");
const cors = require("cors");
require("dotenv").config();
const bcrypt = require("bcryptjs");

const { syncDB, User } = require("./models");

// Routes
const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/admin");
const userRoutes = require("./routes/user");
const ownerRoutes = require("./routes/owner");  // added owner routes

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("API Running ✅"));
app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/user", userRoutes);
app.use("/owner", ownerRoutes);  // added owner routes

const PORT = process.env.PORT || 5000;

async function bootstrap() {
  await syncDB();

  // Seed admin (runs only first time)
  const admin = await User.findOne({ where: { email: "admin@example.com" } });
  if (!admin) {
    await User.create({
      name: "System Administrator Alpha",
      email: "admin@example.com",
      address: "HQ",
      role: "ADMIN",
      password: await bcrypt.hash("Admin@123", 10),
    });
    console.log("✅ Seeded admin: admin@example.com / Admin@123");
  }

  app.listen(PORT, () =>
    console.log(`🚀 Server running at http://localhost:${PORT}`)
  );
}

bootstrap();
