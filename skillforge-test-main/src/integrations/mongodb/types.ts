// MongoDB Types
export interface User {
  _id: string;
  email: string;
  name?: string;
  role?: 'user' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

export interface Question {
  _id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  createdAt: Date;
  updatedAt: Date;
}

export interface TestResult {
  _id: string;
  userId: string;
  score: number;
  answers: any[];
  completedAt: Date;
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
}
