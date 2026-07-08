// Delte typer for Landslaget-siden.

export type Player = {
  name: string;
  role: string;
  photo: string;
  // Feil 15: Nusa-kortet mangler bevisst alt-tekst -> alt er valgfri her.
  alt?: string;
};

export type MatchResult = {
  stage: string;
  score: string;
  scorers: string;
  meta: string;
};

// Kommer fra /api/scorers (server.js)
export type Scorer = {
  navn: string;
  kamper: number;
  maal: number;
};

// Kommer fra /api/next-match (server.js)
export type NextMatch = {
  turnering: string;
  hjemme: string;
  borte: string;
  dato: string;
};
