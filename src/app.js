import express from "express";
import session from "express-session";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import passport from "passport";
import initializeLocalStrategy from "./strategies/local.strategy.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import initializeGithubStrategy from "./strategies/github.strategy.js";
import connectDB from "./config/db.js";
import MongoStore from "connect-mongo";

dotenv.config();
initializeLocalStrategy();
initializeGithubStrategy();
console.log("Intentando conectar a Mongo...");
connectDB();

console.log("MONGO URI EN APP:", process.env.MONGO_URI);

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
    }),
    cookie: {
      maxAge: 1000 * 60 * 60, // 1 hora
    },
  }),
);


app.use(passport.initialize());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Servidor en puerto ${process.env.PORT}`);
});




