import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema({
  name: String,
  type: String,
  capacity: Number,
  state: { type: String, enum: ['DISPONIBLE','OCUPADO'], default: 'DISPONIBLE' }
});

export default mongoose.model('Resource', resourceSchema);
