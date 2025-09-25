export interface HighScore {
  id: number;
  playerName: string;
  score: number;
  date: string;
}

export const highScores: HighScore[] = [
  { id: 1, playerName: "Alex Rivera", score: 1250, date: "2024-10-15" },
  { id: 2, playerName: "Jordan Lee", score: 1180, date: "2024-10-14" },
  { id: 3, playerName: "Taylor Kim", score: 1095, date: "2024-10-13" },
  { id: 4, playerName: "Casey Patel", score: 1023, date: "2024-10-12" },
  { id: 5, playerName: "Morgan Diaz", score: 987, date: "2024-10-11" },
  { id: 6, playerName: "Riley Chen", score: 945, date: "2024-10-10" },
  { id: 7, playerName: "Quinn Morales", score: 912, date: "2024-10-09" },
  { id: 8, playerName: "Avery Singh", score: 876, date: "2024-10-08" },
];