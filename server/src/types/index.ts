import { Request } from 'express';
import { Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  rollNumber?: string;
  hostelBlock?: string;
  role: 'student' | 'admin';
  googleId?: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IReview extends Document {
  studentId: IUser['_id'];
  mealType: 'breakfast' | 'lunch' | 'dinner';
  date: Date;
  rating: number;
  comment: string;
  photoUrl?: string;
  createdAt: Date;
}

export interface IHygieneScore extends Document {
  studentId: IUser['_id'];
  score: number;
  date: Date;
  createdAt: Date;
}

export interface IComplaint extends Document {
  studentId: IUser['_id'];
  category: string;
  description: string;
  photoUrl?: string;
  status: 'pending' | 'in_review' | 'resolved';
  upvotes: IUser['_id'][];
  createdAt: Date;
}

export interface IMenuVote extends Document {
  week: string;
  day: string;
  mealType: 'breakfast' | 'lunch' | 'dinner';
  dishName: string;
  upvotes: IUser['_id'][];
  downvotes: IUser['_id'][];
  createdAt: Date;
}

export interface AuthRequest extends Request {
  user?: IUser;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  sort?: string;
}

export interface ReviewFilterQuery extends PaginationQuery {
  mealType?: string;
  date?: string;
}

export interface ComplaintFilterQuery extends PaginationQuery {
  status?: string;
  category?: string;
}
