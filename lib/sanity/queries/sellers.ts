import { defineQuery } from "next-sanity";

/**
 * Get seller by Clerk user ID
 */
export const SELLER_BY_CLERK_ID_QUERY = defineQuery(`*[
  _type == "seller"
  && clerkUserId == $clerkUserId
][0]{
  _id,
  name,
  email,
  clerkUserId,
  storeName,
  "slug": slug.current,
  storeDescription,
  "logo": logo{
    asset->{
      _id,
      url
    }
  },
  stripeAccountId,
  isApproved,
  createdAt
}`);

/**
 * Get seller by store slug (for public store page)
 */
export const SELLER_BY_SLUG_QUERY = defineQuery(`*[
  _type == "seller"
  && slug.current == $slug
  && isApproved == true
][0]{
  _id,
  storeName,
  "slug": slug.current,
  storeDescription,
  "logo": logo{
    asset->{
      _id,
      url
    }
  },
  createdAt
}`);

/**
 * Get all approved sellers
 */
export const ALL_SELLERS_QUERY = defineQuery(`*[
  _type == "seller"
  && isApproved == true
] | order(storeName asc) {
  _id,
  storeName,
  "slug": slug.current,
  storeDescription,
  "logo": logo{
    asset->{
      _id,
      url
    }
  }
}`);

/**
 * Get products belonging to a specific seller
 */
export const PRODUCTS_BY_SELLER_QUERY = defineQuery(`*[
  _type == "product"
  && seller._ref == $sellerId
] | order(name asc) {
  _id,
  name,
  "slug": slug.current,
  price,
  "images": images[0...4]{
    _key,
    asset->{
      _id,
      url
    }
  },
  category->{
    _id,
    title,
    "slug": slug.current
  },
  skinType,
  concern,
  stock,
  featured
}`);
