import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { MenuService } from '../services/menu.service';
import { AuthRequest } from '../types';

export const createMenuItem = asyncHandler(async (req: AuthRequest, res: Response) => {
  const menuItem = await MenuService.createMenuItem(req.body);
  res.status(201).json(ApiResponse.created(menuItem, 'Menu item created'));
});

export const getWeeklyMenu = asyncHandler(async (req: Request, res: Response) => {
  const { week } = req.query;
  const menu = await MenuService.getWeeklyMenu(week as string);
  const deadline = MenuService.getSaturdayDeadline();
  res.json(ApiResponse.success({ menu, currentWeek: week || MenuService.getCurrentWeek(), votingDeadline: deadline }));
});

export const voteMenuItem = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { voteType } = req.body;
  const menuItem = await MenuService.vote(req.params.id, String(req.user!._id), voteType);

  const io = req.app.get('io');
  if (io) io.emit('menu_vote', menuItem);

  res.json(ApiResponse.success(menuItem, 'Vote recorded'));
});

export const getStudentsChoice = asyncHandler(async (req: Request, res: Response) => {
  const { week } = req.query;
  const topItems = await MenuService.getStudentsChoice(week as string);
  res.json(ApiResponse.success(topItems));
});

export const deleteMenuItem = asyncHandler(async (req: Request, res: Response) => {
  await MenuService.deleteMenuItem(req.params.id);

  const io = req.app.get('io');
  if (io) io.emit('menu_deleted', { id: req.params.id });

  res.json(ApiResponse.success(null, 'Menu item deleted'));
});
