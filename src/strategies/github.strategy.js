import passport from "passport";
import { Strategy as GitHubStrategy } from "passport-github2";

let user = null;

const initializeGithubStrategy = () => {
  passport.use(
    new GitHubStrategy(
      {
        clientID: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
        callbackURL: "http://localhost:8080/api/v1/auth/github/callback",
      },
      (accessToken, refreshToken, profile, done) => {
        user = {
          email: profile.username,
          role: "admin",
        };

        return done(null, user);
      },
    ),
  );
};

export default initializeGithubStrategy;
