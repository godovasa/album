// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";
import {FHE} from "@fhevm/solidity/lib/FHE.sol";
import {euint32} from "@fhevm/solidity/lib/FHE.sol";

contract CollectiblesPlatform is ZamaEthereumConfig {
    using FHE for euint32;
    struct Collection {
        address owner;
        string name;
        euint32 totalValue;
        bool isPublic;
    }

    struct Item {
        uint256 collectionId;
        uint256 tokenId;
        euint32 value;
        address owner;
    }

    mapping(uint256 => Collection) public collections;
    mapping(uint256 => Item[]) public collectionItems;
    uint256 public collectionCounter;

    event CollectionCreated(uint256 indexed collectionId, address indexed owner);
    event ItemAdded(uint256 indexed collectionId, uint256 indexed itemId);
    event CollectionValued(uint256 indexed collectionId, euint32 value);

    function createCollection(string memory name) external returns (uint256 collectionId) {
        collectionId = collectionCounter++;
        collections[collectionId] = Collection({
            owner: msg.sender,
            name: name,
            totalValue: FHE.asEuint32(0),
            isPublic: false
        });
        emit CollectionCreated(collectionId, msg.sender);
    }

    function addItem(
        uint256 collectionId,
        uint256 tokenId,
        euint32 encryptedValue
    ) external {
        Collection storage collection = collections[collectionId];
        require(collection.owner == msg.sender, "Not owner");

        collectionItems[collectionId].push(Item({
            collectionId: collectionId,
            tokenId: tokenId,
            value: encryptedValue,
            owner: msg.sender
        }));

        collection.totalValue = FHE.add(collection.totalValue, encryptedValue);
        emit ItemAdded(collectionId, tokenId);
    }

    function updateCollectionValue(uint256 collectionId, euint32 encryptedValue) external {
        Collection storage collection = collections[collectionId];
        require(collection.owner == msg.sender, "Not owner");
        collection.totalValue = encryptedValue;
        emit CollectionValued(collectionId, encryptedValue);
    }
}

