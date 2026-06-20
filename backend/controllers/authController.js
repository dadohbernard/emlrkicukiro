
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { findUserByEmail, createUser } from '../models/userModel.js';
import dotenv from 'dotenv';

dotenv.config();

// Define valid positions/roles
const VALID_POSITIONS = ['administrator', 'admin', 'staff'];

const register = async (req, res) => {
  const { u_names, email, phone, password, position } = req.body;

  try {
    // Validate position
    if (!VALID_POSITIONS.includes(position)) {
      return res.status(400).json({ 
        message: 'Invalid position',
        validPositions: VALID_POSITIONS
      });
    }

    const existingUser = await findUserByEmail(email);

    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await createUser(u_names, email, phone, hashedPassword, position);

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: newUser.insertId,
        name: u_names,
        email,
        position,
        phone
      }
    });
  } catch (error) {
    console.error('Error during user registration:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await findUserByEmail(email);

    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.u_password);

    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { 
        id: user.u_id,
        position: user.u_position 
      }, 
      process.env.JWT_SECRET, 
      { expiresIn: '1h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.u_id,
        name: user.u_names,
        email: user.u_email,
        position: user.u_position,
        phone: user.u_phone
      }
    });

  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export { register, login };