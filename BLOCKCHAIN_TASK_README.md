# Blockchain Endpoint Setup Guide

This document explains how to reproduce and run the `/api/v1/blockchain/info` endpoint locally.

---

## Prerequisites

- Node.js 18+
- npm

---

## 1. Install Hardhat (v2)

Navigate to the smart contract project:

```bash
cd smart-contract
```

Install Hardhat v2:

```bash
npm install
```

> The `smart-contract` project already includes Hardhat v2 as a development dependency.

---

## 2. Start a local blockchain

Inside the `smart-contract` folder:

```bash
npx hardhat node
```

This starts a local Ethereum JSON-RPC server at:

```
http://127.0.0.1:8545
```

Keep this terminal running.

---

## 3. Compile the smart contract

```bash
npx hardhat compile
```

This compiles the Solidity contract and generates the required artifacts.

---

## 4. Deploy the smart contract

Deploy the `DemoStorage` contract to the local Hardhat network:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

Example output:

```text
Deploying DemoStorage...

==================================
DemoStorage deployed successfully!
Contract Address:
0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
==================================
```

Copy the deployed contract address.

---

## 5. Configure the backend

Navigate to the backend project:

```bash
cd ../royalcity
```

Open the backend `.env` file and update the following values:

```env
RPC_URL=http://127.0.0.1:8545
CONTRACT_ADDRESS=0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
```

---

## 6. Install backend dependencies

Inside the `royalcity` folder:

```bash
npm install
```

---

## 7. Start the backend

```bash
npm run dev
```

---

## 8. Test the endpoint

Request:

```
GET /api/v1/blockchain/info
```

Example:

```
GET http://localhost:4006/api/v1/blockchain/info
```

Successful response:

```json
{
  "success": true,
  "data": {
    "projectName": "RoyalCity",
    "version": "1",
    "owner": "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"
  }
}
```

---

# How it works

```
Client
    │
    ▼
GET /api/v1/blockchain/info
    │
    ▼
Express Route
    │
    ▼
Blockchain Controller
    │
    ▼
Blockchain Service
    │
    ▼
ethers.js
    │
    ▼
Hardhat Local JSON-RPC
    │
    ▼
DemoStorage Smart Contract
```

The backend creates an `ethers.Contract` instance using:

- `RPC_URL`
- `CONTRACT_ADDRESS`
- `blockchainAbi.js`

It then calls the contract's public getter functions:

- `projectName()`
- `version()`
- `owner()`

and returns the values as a JSON response.

---

## Notes

- Keep the Hardhat node running while testing.
- Redeploying the contract will generate a new contract address.
- If the contract address changes, update `CONTRACT_ADDRESS` in the backend `.env` file.
- The endpoint only reads data from the blockchain (`view` functions) and does not submit any transactions.
