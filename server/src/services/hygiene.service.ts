import HygieneScore from '../models/hygieneScore.model';
import { ApiError } from '../utils/ApiError';

export class HygieneService {
  static async submitScore(studentId: string, score: number) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existing = await HygieneScore.findOne({ studentId, date: today });
    if (existing) {
      existing.score = score;
      await existing.save();
      return existing;
    }

    return HygieneScore.create({ studentId, score, date: today });
  }

  static async getTodayAverage() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const result = await HygieneScore.aggregate([
      { $match: { date: today } },
      { $group: { _id: null, averageScore: { $avg: '$score' }, totalRatings: { $sum: 1 } } },
    ]);

    return result[0] || { averageScore: 0, totalRatings: 0 };
  }

  static async getWeeklyTrend() {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const trend = await HygieneScore.aggregate([
      { $match: { date: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
          averageScore: { $avg: '$score' },
          totalRatings: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    return trend.map((t) => ({
      date: t._id,
      averageScore: Math.round(t.averageScore * 10) / 10,
      totalRatings: t.totalRatings,
    }));
  }

  static async getScores(page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [scores, total] = await Promise.all([
      HygieneScore.find()
        .populate('studentId', 'name hostelBlock')
        .sort({ date: -1 })
        .skip(skip)
        .limit(limit),
      HygieneScore.countDocuments(),
    ]);
    return { scores, total, page, limit };
  }
}
