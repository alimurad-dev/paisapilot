import { GoogleGenAI, Type } from "@google/genai";
import { Product, StockStatus, StoreType } from "../types";

// Initialize Gemini Client
// NOTE: In a real deployment, this key comes from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateProductSearch = async (query: string): Promise<Product[]> => {
  if (!process.env.API_KEY) {
    console.warn("No API Key found. Returning mock data.");
    return mockProducts(query);
  }

  try {
    const model = "gemini-2.5-flash";
    const prompt = `Generate a list of 6 realistic products for a price comparison app based on the search query: "${query}". 
    Include realistic prices, varying stock statuses across different stores (Online like Amazon, Flipkart and local offline stores), and 6 months of price history trends.
    Ensure image URLs are valid placeholders from picsum.photos.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              category: { type: Type.STRING },
              description: { type: Type.STRING },
              image: { type: Type.STRING },
              lowestPrice: { type: Type.NUMBER },
              currency: { type: Type.STRING },
              rating: { type: Type.NUMBER },
              reviews: { type: Type.NUMBER },
              stores: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    storeName: { type: Type.STRING },
                    price: { type: Type.NUMBER },
                    currency: { type: Type.STRING },
                    stockStatus: { type: Type.STRING, enum: ["In Stock", "Low Stock", "Out of Stock"] },
                    type: { type: Type.STRING, enum: ["Online", "Local Store"] },
                    location: { type: Type.STRING },
                    lastUpdated: { type: Type.STRING },
                    url: { type: Type.STRING }
                  }
                }
              },
              priceHistory: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    date: { type: Type.STRING },
                    price: { type: Type.NUMBER }
                  }
                }
              }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as Product[];
    }
    return mockProducts(query);

  } catch (error) {
    console.error("Gemini API Error:", error);
    return mockProducts(query);
  }
};

// Fallback Mock Data Generator
const mockProducts = (query: string): Product[] => {
  const mockList: Product[] = [];
  for (let i = 1; i <= 6; i++) {
    mockList.push({
      id: `prod-${i}`,
      name: `${query} Model ${String.fromCharCode(64 + i)} Pro`,
      category: "Electronics",
      description: `High performance ${query} with advanced features and durability.`,
      image: `https://picsum.photos/400/400?random=${i}`,
      lowestPrice: 100 + i * 50,
      currency: "USD",
      rating: 4.5,
      reviews: 120 * i,
      stores: [
        {
          storeName: "Amazon",
          price: 120 + i * 50,
          currency: "USD",
          stockStatus: StockStatus.IN_STOCK,
          type: StoreType.ONLINE,
          lastUpdated: "Just now",
          url: "#"
        },
        {
          storeName: "BestBuy",
          price: 130 + i * 50,
          currency: "USD",
          stockStatus: StockStatus.LOW_STOCK,
          type: StoreType.ONLINE,
          lastUpdated: "1 hour ago",
          url: "#"
        },
        {
          storeName: "Local Tech Shop",
          price: 110 + i * 50,
          currency: "USD",
          stockStatus: StockStatus.IN_STOCK,
          type: StoreType.OFFLINE,
          location: "Downtown, 2km away",
          lastUpdated: "Yesterday",
          url: "#"
        }
      ],
      priceHistory: [
        { date: "2024-01", price: 150 + i * 50 },
        { date: "2024-02", price: 145 + i * 50 },
        { date: "2024-03", price: 140 + i * 50 },
        { date: "2024-04", price: 120 + i * 50 },
      ]
    });
  }
  return mockList;
};

export const getProductAnalysis = async (product: Product): Promise<string> => {
    if (!process.env.API_KEY) return "Analysis unavailable without API key.";
    
    try {
        const model = "gemini-2.5-flash";
        const response = await ai.models.generateContent({
            model,
            contents: `Analyze this product pricing data and give a 2-sentence buying recommendation: ${JSON.stringify(product)}`
        });
        return response.text || "Consider checking price history before buying.";
    } catch (e) {
        return "Recommendation unavailable.";
    }
}