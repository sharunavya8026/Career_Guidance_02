const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');

exports.register = async (req, res) => {
  try {
    const { fullName, name, email, password, confirmPassword } = req.body;
    const studentName = fullName || name;
    const normalizedEmail = email?.trim().toLowerCase();

    if (!studentName || !normalizedEmail || !password || !confirmPassword) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    const existing = await Student.findOne({ email: normalizedEmail });
    if (existing) return res.status(400).json({ message: 'Student already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const student = await Student.create({ name: studentName, email: normalizedEmail, password: hashedPassword });

    const token = jwt.sign({ id: student._id, email: student.email }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });
    res.status(201).json({
      success: true,
      token,
      user: {
        id: student._id,
        fullName: student.name,
        email: student.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();
    if (!normalizedEmail || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const student = await Student.findOne({ email: normalizedEmail });
    if (!student) return res.status(404).json({ message: 'Student not found. Please register first.' });

    const valid = await bcrypt.compare(password, student.password);
    if (!valid) return res.status(401).json({ message: 'Invalid email or password' });

    const token = jwt.sign({ id: student._id, email: student.email }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });
    res.json({
      success: true,
      token,
      user: {
        id: student._id,
        fullName: student.name,
        email: student.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const student = await Student.findOne({ email });
    if (!student) return res.status(404).json({ message: 'Email not found' });

    res.json({ success: true, message: 'Email found. You can reset your password.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { email, password, confirmPassword } = req.body;
    if (!email || !password || !confirmPassword) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    const student = await Student.findOne({ email });
    if (!student) return res.status(404).json({ message: 'Email not found' });

    student.password = await bcrypt.hash(password, 10);
    await student.save();

    res.json({ success: true, message: 'Password reset successful' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
