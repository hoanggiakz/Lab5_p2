module.exports.isAuthenticated = (req, res, next) => {
  if (req.session.user) return next();
  if (req.xhr || req.headers.accept.indexOf('json') > -1) {
    return res.status(403).json({ message: 'Access denied. Please login.' });
  }
  res.redirect('/auth/login');
};
