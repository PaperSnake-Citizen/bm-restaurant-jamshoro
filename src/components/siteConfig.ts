// The only file you edit when you reuse this site for a new restaurant.

export const siteConfig = {
  restaurantName: 'B.M Restaurant',
  // WhatsApp number: digits only, country code first, no "+", no spaces, no leading 0.
  // Example: 0340 3108477 in Pakistan -> '923403108477'
  whatsappNumber: '923403108477',
};

if (!/^\d{11,15}$/.test(siteConfig.whatsappNumber)) {
  // Shows in the browser console while developing, so a wrong number is caught before the client sees it.
  console.warn('siteConfig.whatsappNumber should be digits only with the country code, e.g. 923403108477');
}
