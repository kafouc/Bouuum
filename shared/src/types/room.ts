import { Player } from './player';
import { Track } from './track';

export type RoomStatus = 'WAITING' | 'PLAYING' | 'FINISHED';

export type Difficulty = 'easy' | 'normal' | 'hard';

export interface RoomSettings {
  genre: string[];
  rounds: number;
  difficulty: Difficulty;
}

export interface Room {
  id: string;
  code: string;
  host_id: string;
  status: RoomStatus;
  players: Player[];
  settings: RoomSettings;
  current_round: number;
  playlist: Track[];
  created_at: number;
}
