import mongoose, { Schema } from 'mongoose';
import { IHygieneScore } from '../types';

const hygieneScoreSchema = new Schema<IHygieneScore>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Student ID is required'],
    },
    score: {
      type: Number,
      required: [true, 'Score is required'],
      min: [1, 'Score must be at least 1'],
      max: [10, 'Score cannot exceed 10'],
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
      default: () => new Date(new Date().setHours(0, 0, 0, 0)),
    },
  },
  {
    timestamps: true,
    toJSON: { versionKey: false },
  }
);

hygieneScoreSchema.index({ studentId: 1, date: 1 }, { unique: true });
hygieneScoreSchema.index({ date: -1 });

export default mongoose.model<IHygieneScore>('HygieneScore', hygieneScoreSchema);
