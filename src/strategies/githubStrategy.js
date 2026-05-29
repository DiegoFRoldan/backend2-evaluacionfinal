const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/User');

module.exports = new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: "http://localhost:5000/api/v1/auth/github/callback"
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      // Buscar usuario por ID de provider o email
      let user = await User.findOne({ githubId: profile.id });
      
      if (!user) {
        // Si no existe, crear nuevo usuario
        user = await User.create({
            username: profile.username,
            email: profile.emails[0].value,
            githubId: profile.id,
            provider: 'github',
            role: 'user'
        });
      }
      return done(null, user);
    } catch (err) { return done(err, false); }
  }
);