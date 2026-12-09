import vectorData from "@/data/resume-vectors.json";

export interface EmbeddedChunk {
  id: string;
  section: string;
  content: string;
  embedding: number[];
}

export interface ScoredChunk extends EmbeddedChunk {
  score: number;
}

const RESUME_VECTORS: EmbeddedChunk[] = vectorData as EmbeddedChunk[];

export function cosineSimilarity(vecA: number[], vecB: number[]): number {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }

  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

export function retrieveTopChunks(queryEmbedding: number[], topK = 4): ScoredChunk[] {
  return RESUME_VECTORS.map((chunk) => ({
    ...chunk,
    score: cosineSimilarity(queryEmbedding, chunk.embedding),
  }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}