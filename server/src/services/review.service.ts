import Review from '../models/review.model';
import { ApiError } from '../utils/ApiError';
import { PAGINATION } from '../constants';

export class ReviewService {
  static async createReview(data: {
    studentId: string;
    mealType: string;
    rating: number;
    comment?: string;
    photoUrl?: string;
  }) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingReview = await Review.findOne({
      studentId: data.studentId,
      mealType: data.mealType,
      date: today,
    });

    if (existingReview) {
      throw ApiError.conflict(`You have already reviewed ${data.mealType} today`);
    }

    const review = await Review.create({ ...data, date: today });
    return review.populate('studentId', 'name hostelBlock');
  }

  static async getReviews(filters: {
    mealType?: string;
    date?: string;
    page?: number;
    limit?: number;
  }) {
    const { mealType, date, page = PAGINATION.DEFAULT_PAGE, limit = PAGINATION.DEFAULT_LIMIT } = filters;
    const query: any = {};

    if (mealType) query.mealType = mealType;
    if (date) {
      const d = new Date(date);
      d.setHours(0, 0, 0, 0);
      query.date = d;
    }

    const skip = (page - 1) * limit;
    const [reviews, total] = await Promise.all([
      Review.find(query)
        .populate('studentId', 'name hostelBlock')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Math.min(limit, PAGINATION.MAX_LIMIT)),
      Review.countDocuments(query),
    ]);

    return { reviews, total, page, limit };
  }

  static async getTodayReviews() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return Review.find({ date: today })
      .populate('studentId', 'name hostelBlock')
      .sort({ createdAt: -1 });
  }

  static async getStats(date?: string) {
    const d = date ? new Date(date) : new Date();
    d.setHours(0, 0, 0, 0);

    const stats = await Review.aggregate([
      { $match: { date: d } },
      {
        $group: {
          _id: '$mealType',
          averageRating: { $avg: '$rating' },
          totalReviews: { $sum: 1 },
        },
      },
    ]);

    const overallStats = await Review.aggregate([
      { $match: { date: d } },
      {
        $group: {
          _id: null,
          averageRating: { $avg: '$rating' },
          totalReviews: { $sum: 1 },
        },
      },
    ]);

    return {
      byMeal: stats.reduce((acc: any, s) => {
        acc[s._id] = { averageRating: Math.round(s.averageRating * 10) / 10, totalReviews: s.totalReviews };
        return acc;
      }, {}),
      overall: overallStats[0] || { averageRating: 0, totalReviews: 0 },
    };
  }
}
