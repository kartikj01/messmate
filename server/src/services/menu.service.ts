import MenuVote from '../models/menuVote.model';
import { ApiError } from '../utils/ApiError';

export class MenuService {
  static getCurrentWeek(): string {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 1);
    const diff = now.getTime() - start.getTime();
    const oneWeek = 604800000;
    const weekNum = Math.ceil(diff / oneWeek);
    return `${now.getFullYear()}-W${weekNum.toString().padStart(2, '0')}`;
  }

  static async createMenuItem(data: {
    week: string;
    day: string;
    mealType: string;
    dishName: string;
  }) {
    const existing = await MenuVote.findOne({
      week: data.week,
      day: data.day,
      mealType: data.mealType,
      dishName: data.dishName,
    });

    if (existing) throw ApiError.conflict('This menu item already exists for this slot');
    return MenuVote.create(data);
  }

  static async getWeeklyMenu(week?: string) {
    const targetWeek = week || this.getCurrentWeek();
    const menu = await MenuVote.find({ week: targetWeek }).sort({ day: 1, mealType: 1 });
    return menu;
  }

  static async vote(menuItemId: string, userId: string, voteType: 'upvote' | 'downvote') {
    const menuItem = await MenuVote.findById(menuItemId);
    if (!menuItem) throw ApiError.notFound('Menu item not found');

    // Remove existing votes by this user
    menuItem.upvotes = menuItem.upvotes.filter((id) => id.toString() !== userId);
    menuItem.downvotes = menuItem.downvotes.filter((id) => id.toString() !== userId);

    // Add new vote
    if (voteType === 'upvote') {
      menuItem.upvotes.push(userId as any);
    } else {
      menuItem.downvotes.push(userId as any);
    }

    await menuItem.save();
    return menuItem;
  }

  static async getStudentsChoice(week?: string) {
    const targetWeek = week || this.getCurrentWeek();
    const topItems = await MenuVote.aggregate([
      { $match: { week: targetWeek } },
      {
        $addFields: {
          score: { $subtract: [{ $size: '$upvotes' }, { $size: '$downvotes' }] },
        },
      },
      { $sort: { score: -1 } },
      { $limit: 5 },
    ]);
    return topItems;
  }

  static async deleteMenuItem(id: string) {
    const item = await MenuVote.findByIdAndDelete(id);
    if (!item) throw ApiError.notFound('Menu item not found');
    return item;
  }

  static getSaturdayDeadline(): Date {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const daysUntilSaturday = (6 - dayOfWeek + 7) % 7 || 7;
    const saturday = new Date(now);
    saturday.setDate(now.getDate() + daysUntilSaturday);
    saturday.setHours(23, 59, 59, 999);
    return saturday;
  }
}
