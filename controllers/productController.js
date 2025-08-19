const { Product, Merek } = require('../models');

exports.createProduct = async (req, res) => {
  try {
    const { name, price, stock, description } = req.body;
    const product = await Product.create({ name, price, stock, description, merekId: req.merek.id });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    // const products = await Product.findAll();
    // res.status(200).json(products);
    const page = parseInt(req.query.page) || 1; // default page 1
    const limit = parseInt(req.query.limit) || 10; // default limit 10
    const offset = (page - 1) * limit;

    const { count, rows: products } = await Product.findAndCountAll({
        include: { model: Merek, attributes: ['name', 'description'] },
        order: [['createdAt', 'DESC']],
        limit,
        offset
    });

    const totalPages = Math.ceil(count / limit);

    res.json({
        currentPage: page,
        totalPages,
        totalPosts: count,
        perPage: limit,
        products
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    // const product = await Product.findByPk(req.params.id);
    // if (product) {
    //   res.status(200).json(product);
    // } else {
    //   res.status(404).json({ error: 'Product not found' });
    // }

    const product = await Product.findByPk(req.params.id, {
        include: { model: Merek, attributes: ['name', 'description'] }
    });

    if (!product) return res.status(404).json({ message: 'Product not found' });

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    // const [updated] = await Product.update(req.body, {
    //   where: { id: req.params.id }
    // });
    // if (updated) {
    //   const updatedProduct = await Product.findByPk(req.params.id);
    //   res.status(200).json(updatedProduct);
    // } else {
    //   res.status(404).json({ error: 'Product not found' });
    // }

    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    await product.update(req.body);
    res.json({ message: 'Product updated successfully', product });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    // const deleted = await Product.destroy({
    //   where: { id: req.params.id }
    // });
    // if (deleted) {
    //   res.status(204).send(); // No content
    // } else {
    //   res.status(404).json({ error: 'Product not found' });
    // }

    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    await product.destroy();
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
