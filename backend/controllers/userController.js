const User = require("../models/User");
const createToken = require("../helpers/createToken");

const userController = {
  register: async (req, res) => {
    const { name, email, password } = req.body;
    try {
      const user = await User.signup(name, email, password);
      const token = createToken(user._id);
      res.status(200).json({ user, token });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  login: async (req, res) => {
    const { email, password } = req.body;
    try {
      const user = await User.signin(email, password);
      const token = createToken(user._id);
      res.status(200).json({ user, token });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
};

module.exports = userController;
