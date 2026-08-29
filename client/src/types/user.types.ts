export interface User {
  id: string;
  _id?: string;
  email: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  role: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Profile {
  id: string;
  userId: string;
  bio?: string;
  headline?: string;
  avatarUrl?: string;
  skills: string[];
}
