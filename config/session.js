module.exports = {
  secret: process.env.SESSION_SECRET || 'change_this_secret',
  cookie: { secure: false, maxAge: 1000*60*60*24 }
};
