const User = require('../models/User');

exports.showRegister = (req, res) => {
  res.render('register');
};

exports.register = async (req, res) => {
  try {
    const { username, password, email, phone } = req.body;
    const u = new User({ username, password, email, phone });
    await u.save();
    req.session.user = { id: u._id, username: u.username, role: u.role };
    res.redirect('/');
  } catch (err) {
    res.status(400).send('Error registering user: ' + err.message);
  }
};

exports.showLogin = (req, res) => {
  res.render('login');
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(401).send('Invalid credentials');
  const matched = await user.comparePassword(password);
  if (!matched) return res.status(401).send('Invalid credentials');
  req.session.user = { id: user._id, username: user.username, role: user.role };
  res.redirect('/');
};

exports.logout = (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).send('Logout error');
    res.clearCookie('connect.sid');
    res.redirect('/auth/login');
  });
};

exports.forgot = (req, res) => {
  res.render('forgot');
};
