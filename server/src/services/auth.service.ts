import User from '../models/user.model';
import { ApiError } from '../utils/ApiError';
import { generateToken } from '../utils/jwt';
import { IUser } from '../types';
import { env } from '../config/env';

export class AuthService {
  static async signup(data: {
    name: string;
    email: string;
    password: string;
    rollNumber?: string;
    hostelBlock?: string;
  }): Promise<{ user: IUser; token: string }> {
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) {
      throw ApiError.conflict('Email already registered');
    }

    const user = await User.create({
      ...data,
      role: data.email === env.ADMIN_EMAIL ? 'admin' : 'student',
      isVerified: data.email === env.ADMIN_EMAIL,
    });

    const token = generateToken(user);
    return { user, token };
  }

  static async login(email: string, password: string): Promise<{ user: IUser; token: string }> {
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    if (!user.password) {
      throw ApiError.unauthorized('Please use Google login for this account');
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    const token = generateToken(user);
    return { user, token };
  }

  static async getProfile(userId: string): Promise<IUser> {
    const user = await User.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found');
    }
    return user;
  }

  static async handleGoogleAuth(user: IUser): Promise<string> {
    return generateToken(user);
  }
}
