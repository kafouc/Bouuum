import { Player } from './player';
import { Room, RoomSettings } from './room';
import { Track, TrackAnswer } from './track';

// Client → Server Events
export interface ClientToServerEvents {
  // Room Management
  create_room: (settings: RoomSettings, callback: (room: Room) => void) => void;
  join_room: (code: string, player: Player, callback: (room: Room | null) => void) => void;
  leave_room: (room_id: string) => void;
  
  // Game Control
  start_game: (room_id: string) => void;
  player_ready: (room_id: string, player_id: string) => void;
  submit_answer: (room_id: string, player_id: string, answer: string) => void;
  
  // Time Sync
  time_sync_request: (data: { t0: number }) => void;
  
  // Chat
  chat_message: (room_id: string, player_id: string, message: string) => void;
}

// Server → Client Events
export interface ServerToClientEvents {
  // Room Updates
  room_created: (room: Room) => void;
  room_updated: (room: Room) => void;
  player_joined: (player: Player) => void;
  player_left: (player_id: string) => void;
  
  // Game Events
  game_started: (room: Room) => void;
  play_track: (data: PlayTrackData) => void;
  round_end: (results: TrackAnswer[]) => void;
  game_finished: (final_results: Player[]) => void;
  
  // Player Updates
  answer_result: (result: TrackAnswer) => void;
  score_updated: (player_id: string, score: number, streak: number) => void;
  
  // Time Sync
  time_sync_response: (data: { t0: number; t1: number; t2: number }) => void;
  
  // Chat
  chat_message: (data: ChatMessage) => void;
  
  // Errors
  error: (message: string) => void;
}

export interface PlayTrackData {
  track: Track;
  start_time: number; // Timestamp Unix (ms) pour synchronisation
  duration: number; // Durée en ms (30000 pour 30s)
  round: number;
}

export interface ChatMessage {
  player_id: string;
  player_nickname: string;
  message: string;
  timestamp: number;
}
