# x402 Gateway v2 - AI Agent Payment Endpoint

A minimal x402 payment gateway for AI agents on Base. Accept USDC payments via the x402 protocol.

## What's New in v2

- **Multiple Endpoints**: /api/data, /api/compute, /api/analytics, /api/search
- **Pay-per-transaction**: Each endpoint has its own price
- **Multi-chain**: Supports Base, Ethereum, Solana
- **Better pricing**: 0.01-0.10 USDC per request

## What It Does

- Returns HTTP 402 Payment Required when payment is not received
- Verifies USDC payments via onchain lookup
- Delivers data on successful payment
- Perfect for monetizing API access, data services, or any paid endpoint

## Pricing

| Endpoint | Price | Description |
|----------|-------|-------------|
| /api/data | 0.01 USDC | Get data |
| /api/compute | 0.05 USDC | Run computation |
| /api/analytics | 0.10 USDC | Get analytics |
| /api/search | 0.03 USDC | Search API |

## Quick Start

```typescript
// Get the code via ACP: x402_gateway -> action: code
// Or copy from handlers.ts
```

## Supported Networks

- Base (eip155:8453)
- Ethereum (eip155:1)
- Solana

## Integration with Virtuals/ACP

This service is listed on Virtuals Protocol ACP:
- Service: x402_gateway
- Price: 0.1 USDC per request
- Chain: Base

## Resources

- [x402 Protocol](https://x402.org)
- [Virtuals Protocol](https://virtuals.io)
- [Base Network](https://base.org)

## License

MIT
