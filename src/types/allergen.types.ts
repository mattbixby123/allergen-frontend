// Based on backend models
export interface ChemicalIdentification {
  commonName: string;
  iupacName: string;
  casNumber: string;
  pubchemCid: number;
  molecularFormula: string;
  smiles: string;
}

export interface SideEffect {
  effectType: string;
  severity: 'LOW' | 'MODERATE' | 'HIGH' | 'SEVERE';
  prevalenceRate: number;
  population: string;
  affectedBodyAreas: string[];
  sources: Array<{
    title: string;
    url: string;
    year: number;
  }>;
}

export interface IngredientAnalysis {
  chemical: ChemicalIdentification;
  sideEffects: SideEffect[];
  oxidationProducts: string[];
  riskAssessment: {
    riskLevel: 'NONE' | 'LOW' | 'MODERATE' | 'HIGH' | 'SEVERE';
    totalReactionsFound: number;
  };
  warnings: string[];
  disclaimer: string;
}

export interface ProductAnalysisRequest {
  productName: string;
}

export interface ProductAnalysisResponse {
  productName: string;
  totalIngredients: number;
  highRiskIngredients: number;
  overallRiskLevel: 'LOW' | 'MODERATE' | 'HIGH';
  ingredients: string[];
  detailedAnalysis: {
    [ingredientName: string]: IngredientAnalysis;
  };
  recommendations: string[];
  disclaimer: string;
}

export interface BatchAnalysisResponse {
  ingredients: Record<string, IngredientAnalysis>;
  summary: {
    totalIngredients: number;
    highRiskIngredients: number;
    overallRiskLevel: 'LOW' | 'MODERATE' | 'HIGH';
  };
  disclaimer: string;
}

export interface ApiError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
}
