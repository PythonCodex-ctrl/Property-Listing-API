# Property Listing API

A modular JavaScript application that simulates a property listing database. The system provides utility functions for filtering, sorting, summarising, and asynchronously retrieving real estate listings using modern JavaScript (ES6+) features.

## Features

* Filter listings by location (case-insensitive)
* Filter listings by maximum price
* Filter listings by property type (`sale` or `rent`)
* Sort listings by price (ascending or descending)
* Generate listing statistics using `.reduce()`
* Simulate database queries using Promises
* Handle missing listings with a fallback mechanism using `async/await`

## Project Structure

* `listings.js` — Mock database containing property listings
* `listingUtils.js` — Utility functions for filtering, sorting, and summarising listings
* `main.js` — Test runner and asynchronous simulation workflows
* `package.json` — Project configuration

## Requirements

* Node.js v14 or higher

## Setup

Ensure your `package.json` contains:

```json
{
  "type": "module"
}
```

## Running the Project

Open a terminal in the project directory and run:

```bash
node main.js
```

## Example Operations

* Filter properties by location
* Filter properties by maximum price
* Filter properties by transaction type
* Sort properties by price
* Generate property statistics
* Fetch a property asynchronously
* Return a fallback property when a listing is unavailable

## Author

Anaelechi Samuel Ikechukwu
