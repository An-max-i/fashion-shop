import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },       // Название (например, "Hoodies & Sweatshirt")
  price: { type: Number, required: true },       // Цена
  category: { type: String, required: true },    // Категория (hoodies, coats, tees)
  image: { type: String, required: true },       // Ссылка на картинку
  tag: { type: String, default: 'regular' }      // Метка для главной: 'new_arrival' или 'young_favourite'
}, { timestamps: true });

export default mongoose.model('Product', productSchema);
