const User = require('../models/User');
const { signToken } = require('../utils/jwt');

function authResponse(user) {
  return {
    token: signToken(user),
    user: { id: user._id, name: user.name, email: user.email }
  };
}

async function register(req, res, next) {
  try {
    const exists = await User.findOne({ email: req.body.email });
    if (exists) return res.status(409).json({ message: 'Email already registered' });
    const user = await User.create(req.body);
    res.status(201).json(authResponse(user));
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user || !(await user.comparePassword(req.body.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json(authResponse(user));
  } catch (error) {
    next(error);
  }
}

async function me(req, res) {
  res.json({ user: req.user });
}

module.exports = { register, login, me };
