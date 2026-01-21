// Config for Shopify Integration
// HOW TO FIND VARIANT ID:
// 1. Go to your Shopify Admin -> Products -> Select Product
// 2. The URL will look like: admin.shopify.com/store/.../products/12345/variants/987654321
// 3. The last number (987654321) is your Variant ID.
// 
// Alternatively, go to the product page on your live site and add `.json` to the end of the URL. 
// Look for "variants": [{"id": 12345678, ...}]

const SHOPIFY_DOMAIN = "rarevisual.com";
const VARIANT_ID = "YOUR_VARIANT_ID_HERE"; // <--- 我们需要替换这个 ID

export const CHECKOUT_URL = `https://${SHOPIFY_DOMAIN}/cart/${VARIANT_ID}:1?storefront=true`;

// Fallback to product page if no ID is set yet
export const BUY_LINK = VARIANT_ID === "YOUR_VARIANT_ID_HERE"
    ? "https://rarevisual.com/products/doll-bag-charm-keychain-handcrafted"
    : CHECKOUT_URL;
