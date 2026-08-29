export interface IEmbeddingPlugin {
  generateEmbedding(text: string): Promise<number[]>;
  findSimilar(collection: string, embedding: number[], limit: number): Promise<any[]>;
}

export class MongoAtlasEmbeddingPlugin implements IEmbeddingPlugin {
  async generateEmbedding(text: string): Promise<number[]> {
    // Stub implementation
    return [];
  }

  async findSimilar(collection: string, embedding: number[], limit: number): Promise<any[]> {
    // Stub implementation: Would use MongoDB Atlas Vector Search
    return [];
  }
}
