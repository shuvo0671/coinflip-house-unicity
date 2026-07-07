**✅ Here's a clean and professional README.md for your CoinFlip House Agent project:**

---

**Create a new file** in your project root (`/workspaces/coinflip-house-unicity`) named `README.md` and paste the following content:

```markdown
# CoinFlip House Agent - Unicity Sphere

A fully autonomous Coin Flip Betting Game powered by Unicity Sphere SDK. Users can bet on Heads or Tails, and the House Agent automatically flips the coin, settles bets, and pays winners instantly.

---

## Features

- Autonomous Agent: Runs 24/7 and handles bets independently
- Real-time Settlement: Instant payout on win (2x) or loss
- DM-based Betting: Simple command like bet 5 UCT on heads
- Live Payment Detection: Automatically detects incoming bets
- Clear Win/Loss Messages: Beautiful notifications sent via Sphere
- PM2 Ready: Easy to run persistently

---

## How to Play

1. Go to https://sphere.unicity.network
2. Connect your Sphere wallet
3. Send a Direct Message to @coinflip-house-shuvo:
   bet 5 UCT on heads
4. Send the payment with memo: bet heads
5. Wait for the result — you will receive a clear Win or Loss message

Payout: Win = 2x your bet

---

## Project Structure


```

coinflip-house-unicity/
├── house-agent/
│   ├── index.js          # Main Autonomous Agent
│   ├── package.json
│   └── .env
├── README.md
└── dashboard/            # (Future - React Dashboard)

```

---

## Setup & Run Locally

### 1. Install Dependencies
```bash
cd house-agent
npm install

```

### 2. Create .env file

```env
DEVICE_ID=coinflip-house-stable-001
ORACLE_API_KEY=sk_ddc3cfcc001e4a28ac3fad7407f99590

```

### 3. Run the Agent

```bash
node index.js

```

### 4. Run with PM2 (Recommended for 24/7)

```bash
npm install -g pm2
pm2 start index.js --name coinflip-house
pm2 save
pm2 startup

```

---

## Commands

| Command | Description |
| --- | --- |
| `bet 10 UCT on heads` | Place a bet |
| `pm2 logs coinflip-house` | View live logs |
| `pm2 restart coinflip-house` | Restart the agent |
| `pm2 status` | Check if agent is running |

---

## Funding the House

Send test UCT to @coinflip-house-shuvo so the House can pay winners.

---

## Future Improvements

* Beautiful Web Dashboard
* Commit-Reveal Fairness System
* House Edge (1.95x payout)
* Statistics & Leaderboard
* Railway / Render Deployment

---

## Tech Stack

* Unicity Sphere SDK
* Node.js
* PM2 (Process Manager)
* Testnet2

---

Made with ❤️ for Unicity Ecosystem

---

### How to save this README:

Run these commands in your terminal:

```bash
cd /workspaces/coinflip-house-unicity
cat > README.md << 'EOL'
# Paste the entire README content above here
EOL

```

Would you like me to also create a Dashboard README or improve anything in this README?
