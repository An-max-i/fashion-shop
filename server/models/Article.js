import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema({
  tag: { type: String, required: true, trim: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  image: { type: String, default: '/images/01.jpg' },
  readTime: { type: String, default: '3 мин чтения' }
}, { timestamps: true });

export default mongoose.model('Article', articleSchema);
