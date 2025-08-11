import mongoose from 'mongoose';

const patientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters long']
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: [0, 'Age must be a positive number'],
    max: [150, 'Age must be realistic']
  },
  gender: {
    type: String,
    required: [true, 'Gender is required'],
    enum: ['Male', 'Female', 'Other']
  },
  disease: {
    type: String,
    required: [true, 'Disease is required'],
    trim: true,
    minlength: [2, 'Disease must be at least 2 characters long']
  }
}, {
  timestamps: true
});

export default mongoose.model('Patient', patientSchema);