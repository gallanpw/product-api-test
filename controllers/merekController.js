const { Merek } = require('../models');

exports.createMerek = async (req, res) => {
  try {
    const { name, description } = req.body;
    const merek = await Merek.create({ name, description });
    res.status(201).json(merek);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllMerek = async (req, res) => {
  try {
    // const mereks = await Merek.findAll();
    // res.status(200).json(mereks);
    const page = parseInt(req.query.page) || 1; // default page 1
    const limit = parseInt(req.query.limit) || 10; // default limit 10
    const offset = (page - 1) * limit;

    const { count, rows: mereks } = await Merek.findAndCountAll({
        // include: { model: User, attributes: ['name', 'email'] },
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
        mereks
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMerekById = async (req, res) => {
  try {
    const merek = await Merek.findByPk(req.params.id);
    if (merek) {
      res.status(200).json(merek);
    } else {
      res.status(404).json({ error: 'Merek not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateMerek = async (req, res) => {
  try {
    const [updated] = await Merek.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedMerek = await Merek.findByPk(req.params.id);
      res.status(200).json(updatedMerek);
    } else {
      res.status(404).json({ error: 'Merek not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteMerek = async (req, res) => {
  try {
    // const deleted = await Merek.destroy({
    //   where: { id: req.params.id }
    // });
    // if (deleted) {
    //   res.status(204).send(); // No content
    // } else {
    //   res.status(404).json({ error: 'Merek not found' });
    // }

    const merek = await Merek.findByPk(req.params.id);
    if (!merek) return res.status(404).json({ message: 'Merek not found' });

    await merek.destroy();
    res.json({ message: 'Merek deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
