const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const validator = require("validator");

const Schema = mongoose.Schema;

const userSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
});

// static signup method
userSchema.statics.signup = async function (name, email, password) {
  // validataion
  if (!name || !email || !password) {
    throw new Error("Please fill in all fields");
  }
  if (!validator.isEmail(email)) {
    throw new Error("Email is not valid");
  }

  const exist = await this.findOne({ email });

  if (exist) {
    throw new Error("Email already in use");
  }

  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(password, salt);

  const user = await this.create({
    name,
    email,
    password: hashPassword,
  });

  return user;
};

userSchema.statics.signin = async function (email, password) {
  if (!email || !password) {
    throw new Error("Please fill in all fields");
  }

  const user = await this.findOne({ email });

  if (!user) {
    throw new Error("Email incorrect");
  }

  const compare = await bcrypt.compare(password, user.password);

  if (!compare) {
    throw new Error("Password incorrect");
  }

  return user;
};

module.exports = mongoose.model("User", userSchema);
