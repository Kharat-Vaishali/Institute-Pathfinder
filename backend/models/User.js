const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true
    },

    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please use a valid email']
    },

    phone: {
      type: String,
      required: [true, 'Phone is required'],
      match: [/^[6-9]\d{9}$/, 'Enter valid 10-digit phone']
    },

    course: {
      type: String,
      required: [true, 'Course is required']
    },

    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6
    },

    domains: {
      type: [String],
      default: []
    },

    role: {
      type: String,
      enum: ['student', 'admin'],
      default: 'student'
    },

    status: {
      type: String,
      enum: ['pending', 'approved'],
      default: 'pending'
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model('User', userSchema)
