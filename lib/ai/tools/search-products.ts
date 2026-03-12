import { tool } from "ai";
import { z } from "zod";
import { sanityFetch } from "@/sanity/lib/live";
import { AI_SEARCH_PRODUCTS_QUERY } from "@/lib/sanity/queries/products";
import { formatPrice } from "@/lib/utils";
import { getStockStatus, getStockMessage } from "@/lib/constants/stock";
import { SKIN_TYPE_VALUES, CONCERN_VALUES } from "@/lib/constants/filters";
import type { AI_SEARCH_PRODUCTS_QUERYResult } from "@/sanity.types";
import type { SearchProduct } from "@/lib/ai/types";

const productSearchSchema = z.object({
  query: z
    .string()
    .optional()
    .default("")
    .describe(
      "Search term to find products by name, description, or category (e.g., 'vitamin c serum', 'moisturizer', 'sunscreen')"
    ),
  category: z
    .string()
    .optional()
    .default("")
    .describe(
      "Filter by category slug (e.g., 'cleansers', 'moisturizers', 'serums', 'sunscreens')"
    ),
  skinType: z
    .enum(["", ...SKIN_TYPE_VALUES])
    .optional()
    .default("")
    .describe("Filter by skin type"),
  concern: z
    .enum(["", ...CONCERN_VALUES])
    .optional()
    .default("")
    .describe("Filter by skin concern"),
  minPrice: z
    .number()
    .optional()
    .default(0)
    .describe("Minimum price in USD (e.g., 10)"),
  maxPrice: z
    .number()
    .optional()
    .default(0)
    .describe("Maximum price in USD (e.g., 50). Use 0 for no maximum."),
});

export const searchProductsTool = tool({
  description:
    "Search for skincare products on Samki Digital Market. Can search by name, description, or category, and filter by skin type, concern, and price range. Returns product details including stock availability.",
  inputSchema: productSearchSchema,
  execute: async ({ query, category, skinType, concern, minPrice, maxPrice }) => {
    console.log("[SearchProducts] Query received:", {
      query,
      category,
      skinType,
      concern,
      minPrice,
      maxPrice,
    });

    try {
      const { data: products } = await sanityFetch({
        query: AI_SEARCH_PRODUCTS_QUERY,
        params: {
          searchQuery: query || "",
          categorySlug: category || "",
          skinType: skinType || "",
          concern: concern || "",
          minPrice: minPrice || 0,
          maxPrice: maxPrice || 0,
        },
      });

      console.log("[SearchProducts] Products found:", products.length);

      if (products.length === 0) {
        return {
          found: false,
          message:
            "No products found matching your criteria. Try different search terms or filters.",
          products: [],
          filters: {
            query,
            category,
            skinType,
            concern,
            minPrice,
            maxPrice,
          },
        };
      }

      // Format the results with stock status for the AI to communicate
      const formattedProducts: SearchProduct[] = (
        products as AI_SEARCH_PRODUCTS_QUERYResult
      ).map((product) => ({
        id: product._id,
        name: product.name ?? null,
        slug: product.slug ?? null,
        description: product.description ?? null,
        price: product.price ?? null,
        priceFormatted: product.price ? formatPrice(product.price) : null,
        category: product.category?.title ?? null,
        categorySlug: product.category?.slug ?? null,
        skinType: product.skinType ?? null,
        concern: product.concern ?? null,
        volume: product.volume ?? null,
        ingredients: product.ingredients ?? null,
        seller: product.seller?.storeName ?? null,
        stockCount: product.stock ?? 0,
        stockStatus: getStockStatus(product.stock),
        stockMessage: getStockMessage(product.stock),
        featured: product.featured ?? false,
        imageUrl: product.image?.asset?.url ?? null,
        productUrl: product.slug ? `/products/${product.slug}` : null,
      }));

      return {
        found: true,
        message: `Found ${products.length} product${products.length === 1 ? "" : "s"} matching your search.`,
        totalResults: products.length,
        products: formattedProducts,
        filters: {
          query,
          category,
          skinType,
          concern,
          minPrice,
          maxPrice,
        },
      };
    } catch (error) {
      console.error("[SearchProducts] Error:", error);
      return {
        found: false,
        message: "An error occurred while searching for products.",
        products: [],
        error: error instanceof Error ? error.message : "Unknown error",
        filters: {
          query,
          category,
          skinType,
          concern,
          minPrice,
          maxPrice,
        },
      };
    }
  },
});
