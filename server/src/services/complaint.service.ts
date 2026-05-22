import Complaint from '../models/complaint.model';
import { ApiError } from '../utils/ApiError';
import { PAGINATION } from '../constants';

export class ComplaintService {
  static async createComplaint(data: {
    studentId: string;
    category: string;
    description: string;
    photoUrl?: string;
  }) {
    const complaint = await Complaint.create(data);
    return complaint.populate('studentId', 'name hostelBlock');
  }

  static async getComplaints(filters: {
    status?: string;
    category?: string;
    page?: number;
    limit?: number;
  }) {
    const { status, category, page = PAGINATION.DEFAULT_PAGE, limit = PAGINATION.DEFAULT_LIMIT } = filters;
    const query: any = {};

    if (status) query.status = status;
    if (category) query.category = category;

    const skip = (page - 1) * limit;
    const [complaints, total] = await Promise.all([
      Complaint.find(query)
        .populate('studentId', 'name hostelBlock')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Math.min(limit, PAGINATION.MAX_LIMIT)),
      Complaint.countDocuments(query),
    ]);

    return { complaints, total, page, limit };
  }

  static async getComplaintById(id: string) {
    const complaint = await Complaint.findById(id).populate('studentId', 'name hostelBlock');
    if (!complaint) throw ApiError.notFound('Complaint not found');
    return complaint;
  }

  static async updateStatus(id: string, status: string) {
    const complaint = await Complaint.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    ).populate('studentId', 'name hostelBlock');

    if (!complaint) throw ApiError.notFound('Complaint not found');
    return complaint;
  }

  static async toggleUpvote(id: string, userId: string) {
    const complaint = await Complaint.findById(id);
    if (!complaint) throw ApiError.notFound('Complaint not found');

    const userIndex = complaint.upvotes.indexOf(userId as any);
    if (userIndex > -1) {
      complaint.upvotes.splice(userIndex, 1);
    } else {
      complaint.upvotes.push(userId as any);
    }

    await complaint.save();
    return complaint.populate('studentId', 'name hostelBlock');
  }

  static async getOpenCount() {
    return Complaint.countDocuments({ status: { $ne: 'resolved' } });
  }
}
