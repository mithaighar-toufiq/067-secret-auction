# #67 Secret Auction — Beginner

## What it does
Sealed-bid auction on one device: each bidder enters a hidden bid, then the winner is revealed.

## Features
- Editable item name, bidder name + bid in ₹ with validation
- Bid amounts masked until the auction ends, duplicate names blocked
- Winner reveal with tie detection, full bid list shown after ending
- Reset for a new round

## How to run
Open `index.html` by double-clicking it. Works offline via `file://`.

## Tech
Single HTML file, inline CSS and JavaScript.

## Honest limitations
- "Secret" means hidden on screen only — bids live in page memory, so anyone with dev tools could see them. Not for real money auctions.
- Nothing is persisted; refreshing clears the auction.

Built by MITHAIGHAR TOUFIQ
