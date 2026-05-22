import mongoose, { Schema } from 'mongoose';
import { IReview } from '../types';

const reviewSchema = new Schema<IReview>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Student ID is required'],
    },
    mealType: {
      type: String,
      enum: ['breakfast', 'lunch', 'dinner'],
      required: [true, 'Meal type is required'],
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
      default: () => new Date(new Date().setHours(0, 0, 0, 0)),
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
    },
    comment: {
      type: String,
      trim: true,
      maxlength: [500, 'Comment cannot exceed 500 characters'],
    },
    photoUrl: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true, versionKey: false },
  }
);

reviewSchema.index({ studentId: 1, mealType: 1, date: 1 }, { unique: true });
reviewSchema.index({ date: -1 });
reviewSchema.index({ mealType: 1 });
reviewSchema.index({ rating: 1 });

export default mongoose.model<IReview>('Review', reviewSchema);
