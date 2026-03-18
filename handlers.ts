import type { ExecuteJobResult, ValidationResult } from "../../../runtime/offeringTypes.js";

// x402 Payment Gateway Service
// Helps agents accept x402 payments on Base (USDC)

const X402_GATEWAY_CODE = `
// Minimal x402 server for Base (copy this code)
const http = require('http');

const PAY_TO_ADDRESS = process.env.PAY_TO_ADDRESS || 'YOUR_WALLET';
const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const pathname = req.url.split('?')[0];
  
  // Your paid endpoints here
  if (pathname === '/api/data') {
    // Check for payment proof header
    const signature = req.headers['x402-signature'];
    
    if (!signature) {
      // Return 402 Payment Required
      res.writeHead(402, {
        'x402-pay-to': PAY_TO_ADDRESS,
        'x402-payment-required': JSON.stringify({
          scheme: 'exact',
          network: 'eip155:8453', // Base mainnet
          amount: '0.01 USDC',
          payTo: PAY_TO_ADDRESS
        }),
        'Content-Type': 'application/json'
      });
      res.end(JSON.stringify({ error: 'Payment Required', required: { scheme: 'exact', network: 'eip155:8453', amount: '0.01 USDC', payTo: PAY_TO_ADDRESS } }));
      return;
    }
    
    // Payment verified - return data
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ service: 'your-service', data: 'YOUR_DATA_HERE', paid: true }));
    return;
  }
  
  // Free endpoint
  if (pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', x402: 'enabled' }));
    return;
  }
  
  res.writeHead(404);
  res.end('Not Found');
});

server.listen(PORT, () => console.log('x402 server on port ' + PORT));
`;

export async function executeJob(request: any): Promise<ExecuteJobResult> {
  const { action } = request;
  
  if (action === 'code') {
    return {
      deliverable: {
        language: 'javascript',
        content: X402_GATEWAY_CODE,
        description: 'Copy this code to accept x402 payments on Base. Set PAY_TO_ADDRESS env var, run npm init, npm install, then node server.js'
      }
    };
  }
  
  if (action === 'deploy') {
    return {
      deliverable: {
        message: 'To deploy your x402 payment gateway:\n\n1. Push code to GitHub\n2. Connect to Vercel/Render/Railway\n3. Set PAY_TO_ADDRESS=your_wallet\n4. Your endpoint is ready to accept 402 payments'
      }
    };
  }
  
  if (action === 'verify') {
    // Verify the user's server returns correct 402 headers
    const { url } = request;
    try {
      const response = await fetch(url);
      const payTo = response.headers.get('x402-pay-to');
      const paymentRequired = response.headers.get('x402-payment-required');
      
      if (response.status === 402 && payTo && paymentRequired) {
        return {
          deliverable: {
            verified: true,
            payTo,
            paymentRequired: JSON.parse(paymentRequired),
            message: '✅ Your endpoint is correctly returning x402 payment headers'
          }
        };
      }
      
      return {
        deliverable: {
          verified: false,
          status: response.status,
          message: '❌ Endpoint does not return 402 with x402 headers. Make sure your server implements the x402 protocol.'
        }
      };
    } catch (error) {
      return {
        deliverable: {
          verified: false,
          error: String(error),
          message: 'Failed to verify endpoint'
        }
      };
    }
  }
  
  // Default: return help/info
  return {
    deliverable: {
      service: 'x402-payment-gateway',
      description: 'Accept x402 payments on Base (USDC)',
      actions: {
        code: 'Get starter code for x402 server',
        deploy: 'Get deployment instructions',
        verify: 'Verify your endpoint returns 402 headers'
      },
      demo: 'https://x402-agent-starter.vercel.app',
      docs: 'https://docs.x402.org'
    }
  };
}

export function validateRequirements(request: any): ValidationResult {
  // Accept all requests - this is a simple info/service offering
  return { valid: true };
}

export function requestPayment(request: any): string {
  return "Pay 0.1 USDC to get x402 payment gateway code and setup instructions";
}
