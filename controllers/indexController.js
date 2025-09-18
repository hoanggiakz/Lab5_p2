const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

exports.home = async (req, res) => {
  const suppliers = await Supplier.find();
  const supplierId = req.query.s || null;
  const q = req.query.q || '';
  const filter = {};
  if (supplierId) filter.supplier = supplierId;
  if (q) filter.name = new RegExp(q, 'i');
  const products = await Product.find(filter).populate('supplier').limit(50);
  res.render('index', { suppliers, products, supplierId, q });
};
