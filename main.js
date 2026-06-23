// ── Imports ──────────────────────────────────
import listings from "./listings.js";
import {
    filterByLocation, 
    filterByMaxPrice, 
    filterByType, 
    sortByPrice,
    summarise
} from "./listingUtils.js";

// ── Filter Tests ──────────────────────────────
console.log(filterByLocation(listings, "Banana Island, Lagos"));

console.log(filterByMaxPrice(listings, 100000000));

console.log(filterByType(listings, "rent"));

console.log(sortByPrice(listings, "asc"));

console.log(summarise(listings));

// ── Chain Combinations ────────────────────────
console.log(sortByPrice(filterByType(listings, "rent"), "asc"));

console.log(filterByMaxPrice(filterByLocation(listings, "Banana Island, Lagos"), 1800000000));

console.log(sortByPrice(filterByType(listings, "sale"), "desc"));

// ── Promise/Async-Await Functions ─────────────────────────
function fetchListing(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
        const found = listings.find(listing => listing.id === id);
        if (found) {
            resolve (found)
        } else {
            reject (new Error("Listing not found"));
        }
    }, 500);
  });
}

// This is to just test for error case..... Kindly overlook
fetchListing(100)
    .then(listing => {
        console.log(listing);
    })
    .catch (error => {
        console.log(error.message);
    }) //Listing not Found


async function getListingOrFallback(id) {
    try {
        const listing = await fetchListing(id);
        return listing;
    } catch (error) {
        console.warn("Warning: " + error.message);
        return {
            id: null,
            title: "Unavailable listing",
            location: "Unknown",
            price: 0,
            type: "rent",
            bedrooms: 0,
            available: false
        };
    }
}

getListingOrFallback(1)
    .then(result => console.log(result));  

    getListingOrFallback(99)
    .then(result => console.log(result)); 