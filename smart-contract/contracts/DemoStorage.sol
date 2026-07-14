// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract DemoStorage {
    string public projectName = "RoyalCity";
    uint256 public version = 1;
    address public owner;

    constructor() {
        owner = msg.sender;
    }
}