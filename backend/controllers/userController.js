const User = require('../models/User');

const listUsers = async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
};

const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email exists' });
    const user = new User({ name, email, password, role });
    await user.save();
    res.status(201).json({ message: 'User created', user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateUser = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  if (updates.password) delete updates.password; 
  try {
    const user = await User.findByIdAndUpdate(id, updates, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { listUsers, createUser, updateUser };
