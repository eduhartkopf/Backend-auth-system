import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import passport from "passport";
import { setUser } from "../data/user.js";

const router = Router();

let user = null;

// REGISTER
router.post("/register", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      status: "error",
      message: "Datos incompletos",
    });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  setUser({
    email,
    password: hashedPassword,
    role: "user",
  });

  return res.json({
    status: "success",
    message: "Usuario registrado",
  });
});

// LOGIN
router.post(
  "/login",
  passport.authenticate("local", { session: false }),
  (req, res) => {
    console.log("USER AUTENTICADO:", req.user);

    const token = jwt.sign(
      {
        email: req.user.email,
        role: req.user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.cookie("authToken", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
    });

    return res.json({
      status: "success",
      message: "Login exitoso",
      token,
    });
  },
);

// LOGIN GITHUB
router.get(
  "/github",
  passport.authenticate("github", { scope: ["user:email"] }),
);

// CALLBACK
router.get(
  "/github/callback",
  passport.authenticate("github", { session: false }),
  (req, res) => {
    const token = jwt.sign(
      {
        email: req.user.email,
        role: req.user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.cookie("authToken", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
    });

    res.send("Login con GitHub exitoso");
  },
);

// LOGOUT

router.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: "Error al cerrar sesión",
      });
    }

    res.clearCookie("authToken");

    return res.json({
      status: "success",
      message: "Logout exitoso",
    });
  });
});

export default router;
