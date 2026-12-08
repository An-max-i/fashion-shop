import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  customerPhone: { type: String, required: true },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      title: String,
      size: String,
      price: Number,
      quantity: Number,
    }
  ],
  totalPrice: { type: Number, required: true },
  status: { type: String, default: 'new' }
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
