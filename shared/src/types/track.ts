export interface Track {
  id: string;
  track_name: string;
  artist_name: string;
  preview_url: string;
  artwork_url: string;
  genre: string;
  release_date?: string;
  collection_name?: string;
  collection_id?: string;
  country?: string;
}

export interface TrackAnswer {
  player_id: string;
  answer: string;
  is_correct: boolean;
  response_time: number; // en millisecondes
  score_earned: number;
}
