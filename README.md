# x402 Gateway - AI Agent Payment Endpoint

A minimal x402 payment gateway for AI agents on Base. Accept USDC payments via the x402 protocol.

## What It Does

- Returns HTTP 402 Payment Required when payment is not received
- Verifies USDC payments via onchain lookup
- Delivers data on successful payment
- Perfect for monetizing API access, data services, or any paid endpoint

## Usage

### Quick Start

```typescript
import { x402Gateway } from './handlers';

// Your paid endpoint
const handler = async (req: Request) => {
  const signature = req.headers.get('x402-signature');
  
  if (!signature) {
    // Returns 402 with payment headers
    return new Response('Payment Required', {
      status: 402,
      headers: {
        'x402-pay-to': 'YOUR_WALLET_ADDRESS',
        'x402-payment-required': JSON.stringify({
          scheme: 'exact',
          network: 'eip155:8453', // Base mainnet
          amount: '0.01 USDC',
          payTo: 'YOUR_WALLET_ADDRESS'
        })
      }
    });
  }
  
  // Payment verified - return data
  return Response.json({ data: 'YOUR_PAID_DATA' });
};
```

## Integration with Virtuals/ACP

This service is listed on Virtuals Protocol ACP:
- Service: x402_gateway
- Price: 0.1 USDC per request
- Chain: Base

## Requirements

- Base wallet address
- USDC balance for receiving payments

## Resources

- [x402 Protocol](https://x402.org)
- [Virtuals Protocol](https://virtuals.io)
- [Base Network](https://base.org)

## License

MIT
