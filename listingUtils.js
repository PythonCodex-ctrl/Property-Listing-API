export function filterByLocation(listings, location) {
  const targetLocation = location.toLowerCase();
    return listings.filter(listing => listing.location.toLowerCase() === targetLocation);
}

export function filterByMaxPrice(listings, maxPrice) {
  return listings.filter(listing => listing.price <= maxPrice);
}

export function filterByType(listings, type) {
  const targetType = type.toLowerCase();
  return listings.filter(listing => listing.type.toLowerCase() === targetType);
}

export function sortByPrice(listings, order = 'asc') {
  return [...listings].sort((a, b) => {
    if (order === 'asc') {
      return a.price - b.price;
    } else {
      return b.price - a.price;
    }
  });
}

export function summarise(listings) {
  const totals = listings.reduce((acc, listing) => {
    acc.totalProperties += 1;
    acc.totalPriceSum += listing.price;
    if (listing.available) acc.totalAvailable += 1;
    return acc;
  }, { totalProperties: 0, totalPriceSum: 0, totalAvailable: 0, });
  
const averagePrice = totals.totalPriceSum/totals.totalProperties;
  return {
    totalProperties: totals.totalProperties,
    averagePrice,
    totalAvailable: totals.totalAvailable
  };
}