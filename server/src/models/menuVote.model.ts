import mongoose, { Schema } from 'mongoose';
import { IMenuVote } from '../types';

const menuVoteSchema = new Schema<IMenuVote>(
  {
    week: {
      type: String,
      required: [true, 'Week identifier is required'],
    },
    day: {
      type: String,
      required: [true, 'Day is required'],
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    },
    mealType: {
      type: String,
      enum: ['breakfast', 'lunch', 'dinner'],
      required: [true, 'Meal type is required'],
    },
    dishName: {
      type: String,
      required: [true, 'Dish name is required'],
      trim: true,
    },
    upvotes: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    downvotes: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true, versionKey: false },
  }
);

menuVoteSchema.virtual('upvoteCount').get(function () {
  return this.upvotes?.length || 0;
});

menuVoteSchema.virtual('downvoteCount').get(function () {
  return this.downvotes?.length || 0;
});

menuVoteSchema.virtual('score').get(function () {
  return (this.upvotes?.length || 0) - (this.downvotes?.length || 0);
});

menuVoteSchema.index({ week: 1, day: 1, mealType: 1 });
menuVoteSchema.index({ week: 1 });

export default mongoose.model<IMenuVote>('MenuVote', menuVoteSchema);
