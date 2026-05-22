
// ─── User ────────────────────────────────────────────────────────────────────
export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  rollNumber?: string;
  hostelBlock?: string;
  isVerified: boolean;
  googleId?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Review ──────────────────────────────────────────────────────────────────
export interface Review {
  _id: string;
  studentId: string | User;
  mealType: 'breakfast' | 'lunch' | 'dinner';
  rating: number;
  comment?: string;
  photoUrl?: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReviewStats {
  overall?: {
    averageRating: number;
    totalReviews: number;
  };
  byMeal?: Record<string, {
    averageRating: number;
    totalReviews: number;
  }>;
}

// ─── Complaint ────────────────────────────────────────────────────────────────
export interface Complaint {
  _id: string;
  studentId: string | User;
  category: string;
  description: string;
  photoUrl?: string;
  status: 'pending' | 'in_review' | 'resolved';
  upvotes: string[];
  createdAt: string;
  updatedAt: string;
}

// ─── Menu ─────────────────────────────────────────────────────────────────────
export interface MenuVote {
  _id: string;
  week: string;
  day: string;
  mealType: 'breakfast' | 'lunch' | 'dinner';
  dishName: string;
  upvotes: string[];
  downvotes: string[];
  createdAt: string;
  updatedAt: string;
}

// ─── Hygiene ──────────────────────────────────────────────────────────────────
export interface HygieneScore {
  _id: string;
  studentId: string | User;
  score: number;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface HygieneTrend {
  date: string;
  averageScore: number;
  totalRatings: number;
}

// ─── API Response ─────────────────────────────────────────────────────────────
export interface ApiResponse<T = any> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
