const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:    { type: String, required: true },
  rating:  { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name required'],
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
  },
  description: {
    type: String,
    required: [true, 'Description required'],
  },
  price: {
    type: Number,
    required: [true, 'Price required'],
    min: 0,
  },
  originalPrice: {
    type: Number,
    default: 0,
  },
  category: {
    type: String,
    required: true,
    enum: ['Formal', 'Casual', 'Sport', 'Accessories'],
  },
  subCategory: String,
  brand: { type: String, default: 'REGNO' },
  images: [{ type: String }],
  sizes: [{
    size:  { type: String, enum: ['XS','S','M','L','XL','XXL','Free'] },
    stock: { type: Number, default: 0 },
  }],
  color: String,
  material: String,
  badge: {
    type: String,
    enum: ['new', 'sale', 'bestseller', ''],
    default: '',
  },
  reviews: [reviewSchema],
  rating:      { type: Number, default: 0 },
  numReviews:  { type: Number, default: 0 },
  isFeatured:  { type: Boolean, default: false },
  isActive:    { type: Boolean, default: true },
}, { timestamps: true });

// Auto-generate slug
productSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = this.name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
  }
  next();
});

// Recalculate rating
productSchema.methods.calcRating = function () {
  if (this.reviews.length === 0) { this.rating = 0; this.numReviews = 0; return; }
  this.numReviews = this.reviews.length;
  this.rating = this.reviews.reduce((sum, r) => sum + r.rating, 0) / this.reviews.length;
};

module.exports = mongoose.model('Product', productSchema);
