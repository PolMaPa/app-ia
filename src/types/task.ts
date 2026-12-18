export interface Task {
  id: string;
  title: string;
  completed: boolean;
  userId: string;
  createdAt: number;
}

export interface UserProfile {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
}
