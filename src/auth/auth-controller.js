import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import {selectUserByUsername} from '../users/user-model.js';
import 'dotenv/config';

const postLogin = async (req, res) => {
  console.log('postLogin', req.body);
  const user = await selectUserByUsername(req.body.username);
  //console.log('user found?', user);
  // if user found in db, compare input password to password hash in database
  const hashedPassword = await bcrypt.hash(req.body.password, 10);
  req.body.password = hashedPassword
  const loginOk = user && await bcrypt.compare(req.body.password, user.password);
  if (loginOk) {
    delete user.password;
    const token = jwt.sign(user, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });
    res.json({...user, token});
  } else {
    res.sendStatus(401);
  }
};

/**
 * Get user information based on token data
 * @param {*} req 
 * @param {*} res 
 */
const getMe = (req, res) => {
    res.json(req.user);
};

export {postLogin, getMe};