# WEBSITE_SPEC.md - Album (Shadow Collectibles Platform)

> **NOTE:** This file is for the frontend developer. After the website is created, this file can be deleted from the repository.

## General Description

Album is a collectibles marketplace with encrypted prices. Collectible prices and ownership remain private until decrypted.

## Website Structure

### Home Page (/)

**Header:**
- Logo "Album" (click → home)
- Navigation:
  - "Collectibles" (click → /collectibles)
  - "Mint" (click → /mint)
  - "My Collection" (click → /my-collection)
  - "Marketplace" (click → /marketplace)
- "Connect Wallet" button

**Hero:**
- Title: "Private Collectibles Marketplace"
- Subtitle: "Collect and trade with encrypted prices"
- Button "Browse Collectibles" (click → /collectibles)

**Features:**
- "Encrypted Prices" - prices stay private
- "Private Ownership" - ownership encrypted
- "Secure Trading" - trade with privacy
- "Collection Privacy" - your collection stays hidden

### Page "Collectibles" (/collectibles)

**Collectible List:**
- Cards for each collectible:
  - Image/Thumbnail
  - Name
  - Owner (encrypted, shown as "***")
  - Price (encrypted, shown as "***")
  - Rarity (encrypted)
  - Button "View Details"
  - Button "Buy" (if for sale)

**Filters:**
- By Category
- By Rarity (encrypted range)
- By Price Range (encrypted)
- Search bar

### Page "Mint" (/mint)

**Mint Form:**
- Field "Collectible Name" (text)
- Field "Description" (textarea, will be encrypted)
- Field "Category" (dropdown)
- Field "Rarity" (dropdown, will be encrypted)
- Field "Image" (file upload)
- Field "Initial Price" (number, optional, will be encrypted)
- Button "Encrypt & Mint"
  - On click: encrypts collectible and mints
  - Shows "Collectible minted successfully"
  - Redirects to /my-collection

### Page "My Collection" (/my-collection)

**Collection List:**
- Grid of your collectibles
- Each collectible:
  - Image
  - Name
  - Price (encrypted, button "Decrypt")
  - Rarity (encrypted, button "Decrypt")
  - Button "List for Sale"
  - Button "Transfer"
  - Button "View Details"
- Total Value (encrypted, button "Decrypt")

### Page "Marketplace" (/marketplace)

**Marketplace List:**
- Collectibles for sale
- Prices (encrypted, shown as "***")
- Button "Buy Collectible"
  - On click: purchases with encrypted price
  - Shows "Purchase successful"

**List for Sale:**
- Select collectible
- Field "Price" (number, will be encrypted)
- Button "Encrypt & List"
  - On click: encrypts price and lists
  - Shows "Listed successfully"

## Common UI Elements

### Modals

**Modal "Collectible Details":**
- Full collectible information
- Encrypted fields shown as "***"
- Button "Buy"
- Button "Decrypt Collectible"
- Button "Close"

**Modal "Decrypt Collectible":**
- Warning: "Decrypting will reveal collectible details. Continue?"
- Buttons: "Cancel", "Confirm Decrypt"

### Notifications

- "Collectible minted successfully" (green)
- "Purchase successful" (green)
- "Listed successfully" (green)
- "Collectible decrypted" (info)

### Loading

- "Encrypting collectible..."
- "Minting collectible..."
- "Processing purchase..."
- "Decrypting collectible..."

## Navigation

- `/` - Home
- `/collectibles` - Browse collectibles
- `/mint` - Mint collectible
- `/my-collection` - My collection
- `/marketplace` - Marketplace

## Design

- Collectibles/NFT theme
- Modern, gallery-style design
- Image galleries
- Encrypted data as "***"
- Responsive design

## Technical Requirements

- Web3 wallet integration
- Zama FHEVM for price encryption
- Display encrypted data as "***"
- Image upload and storage
- Marketplace functionality
- Decryption on user request

