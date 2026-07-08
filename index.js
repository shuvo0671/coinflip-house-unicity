import 'dotenv/config';
import { Sphere } from '@unicitylabs/sphere-sdk';
import { createNodeProviders } from '@unicitylabs/sphere-sdk/impl/nodejs';
import { createWalletApiProviders } from '@unicitylabs/sphere-sdk/impl/shared/wallet-api';
import crypto from 'crypto';
import http from 'http';

let sphere;
const MY_NAMETAG = 'coinflip-house-shuvo';

async function initHouseAgent() {
  console.log('🚀 Final Working CoinFlip House Agent...');

  const base = createNodeProviders({
    network: 'testnet',
    dataDir: './data',
    tokensDir: './tokens',
    oracle: { apiKey: process.env.ORACLE_API_KEY },
  });

  const providers = createWalletApiProviders(base, {
    baseUrl: 'https://wallet-api.unicity.network',
    network: 'testnet2',
    deviceId: process.env.DEVICE_ID,
  });

  const result = await Sphere.init({
    ...providers,
    network: 'testnet2',
    autoGenerate: false,
  });

  sphere = result.sphere;

  console.log('✅ Agent Ready!');
  console.log('Nametag:', MY_NAMETAG);

  sphere.communications.onDirectMessage(handleBetMessage);
  sphere.on('transfer:incoming', handleIncomingPayment);

  console.log('👂 Ready for bets & payments...\n');
}

// Keep Railway container alive
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('CoinFlip House Agent is running...\n');
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`🌐 Health check server running on port ${PORT}`);
});

function flipCoin() {
  return crypto.randomInt(0, 2) === 0 ? 'heads' : 'tails';
}

async function handleBetMessage(msg) {
  const text = msg.content.toLowerCase().trim();
  const player = msg.senderNametag;

  if (player === MY_NAMETAG) return;

  const match = text.match(/bet\s+(\d+)\s*uct?\s+on\s+(heads|tails)/i);
  if (!match) {
    await sphere.communications.sendDM(player, "Format: bet 5 UCT on heads");
    return;
  }

  const amount = match[1];
  const side = match[2];

  console.log(`🎲 Bet from ${player}: ${amount} UCT on ${side}`);
  await sphere.communications.sendDM(player, `✅ Bet noted!\nPlease send ${amount} UCT with memo: "bet ${side}"`);
}

async function handleIncomingPayment(transfer) {
  console.log(`🔥 PAYMENT RECEIVED from ${transfer.senderNametag}`);

  let rawAmount = null;
  if (transfer.tokens && transfer.tokens.length > 0) {
    rawAmount = transfer.tokens[0].amount;
  } else if (transfer.amount) {
    rawAmount = transfer.amount;
  }

  if (!rawAmount) return;
  if (!transfer.memo || !transfer.memo.toLowerCase().includes('bet')) return;

  const player = transfer.senderNametag;
  const amount = BigInt(rawAmount);
  const side = transfer.memo.toLowerCase().includes('heads') ? 'heads' : 'tails';

  const result = flipCoin();
  const won = result === side;

  console.log(`🪙 Flip: ${result} | Player chose: ${side} → ${won ? 'WIN' : 'LOSE'}`);

  if (won) {
    const payout = (amount * 2n).toString();
    await sphere.payments.send({
      recipient: player,
      amount: payout,
      coinId: transfer.tokens?.[0]?.coinId || transfer.coinId,
      memo: `You won! Coin was ${result}`,
    });
    console.log(`✅ PAID ${payout} to ${player}`);
    await sphere.communications.sendDM(player, `🎉 Congratulations! You won!\n\nCoin was: **${result}**\nYou received: **${payout}** UCT!`);
  } else {
    await sphere.communications.sendDM(player, `😢 You lost.\n\nCoin was: **${result}**\nBetter luck next time!`);
  }
}

initHouseAgent().catch(console.error);