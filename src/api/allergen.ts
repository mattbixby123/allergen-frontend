import apiClient from './client';
import {
  type ProductAnalysisRequest,
  type ProductAnalysisResponse,
  type IngredientAnalysis,
  type BatchAnalysisResponse,
} from '../types/allergen.types';

export const allergenApi = {
  async analyzeProduct(data: ProductAnalysisRequest): Promise<ProductAnalysisResponse> {
    const response = await apiClient.post<ProductAnalysisResponse>(
      '/api/allergen/analyze-product',
      data
    );
    return response.data;
  },

  async analyzeSingleIngredient(ingredientName: string): Promise<IngredientAnalysis> {
    const response = await apiClient.get<IngredientAnalysis>(
      `/api/allergen/analyze/${encodeURIComponent(ingredientName)}`
    );
    return response.data;
  },

  async analyzeBatch(ingredients: string[]): Promise<BatchAnalysisResponse> {
    const response = await apiClient.post<BatchAnalysisResponse>(
      '/api/allergen/analyze-batch',
      ingredients
    );
    return response.data;
  },
};
