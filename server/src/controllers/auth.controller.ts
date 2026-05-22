import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { AuthService } from '../services/auth.service';
import { setTokenCookie, clearTokenCookie, generateToken } from '../utils/jwt';
import { AuthRequest, IUser } from '../types';
import { env } from '../config/env';

export const signup = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, password, rollNumber, hostelBlock } = req.body;
  const { user, token } = await AuthService.signup({ name, email, password, rollNumber, hostelBlock });
  setTokenCookie(res, token);
  res.status(201).json(ApiResponse.created({ user, token }, 'Account created successfully'));
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const { user, token } = await AuthService.login(email, password);
  setTokenCookie(res, token);
  res.json(ApiResponse.success({ user, token }, 'Logged in successfully'));
});

export const logout = asyncHandler(async (_req: Request, res: Response) => {
  clearTokenCookie(res);
  res.json(ApiResponse.success(null, 'Logged out successfully'));
});

export const getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await AuthService.getProfile(String(req.user!._id));
  res.json(ApiResponse.success(user));
});

export const googleCallback = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = req.user as IUser;
  const token = generateToken(user);
  setTokenCookie(res, token);
  res.redirect(env.CLIENT_URL);
});
