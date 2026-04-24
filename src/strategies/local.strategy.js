import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcrypt";
import { getUser } from "../data/user.js";

let user = null;

const initializeLocalStrategy = () => {
  passport.use(
    new LocalStrategy(
      {
        usernameField: "email",
        passwordField: "password",
      },
      (email, password, done) => {
        const user = getUser();

        if (!user || user.email !== email) {
          return done(null, false, { message: "Credenciales inválidas" });
        }

        const isValid = bcrypt.compareSync(password, user.password);

        if (!isValid) {
          return done(null, false, { message: "Credenciales inválidas" });
        }

        return done(null, user);
      },
    ),
  );
};

export default initializeLocalStrategy;
