import mongoose, { Schema } from 'mongoose';

const CartSchema = new Schema({
  products: [{
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, default: 1 }
  }]
}, { timestamps: true });

export default mongoose.model('Cart', CartSchema);
