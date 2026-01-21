export interface Player {
  id: string;
  nickname: string;
  avatar_id: number;
  is_guest: boolean;
  socket_id?: string;
  score: number;
  streak: number;
  is_ready: boolean;
  is_host: boolean;
}

export interface GuestPlayer extends Player {
  is_guest: true;
  created_at: number;
}

export interface AuthenticatedPlayer extends Player {
  is_guest: false;
  email: string;
  auth_user_id: string;
}
