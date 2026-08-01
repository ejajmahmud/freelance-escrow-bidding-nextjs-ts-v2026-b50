const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'freelance-escrow-bidding-nextjs-ts-v2026-b50',
        category: 'Freelance Escrow Bidding & Job Marketplace',
        tech: 'TypeScript / Next.js 14 App Router',
        status: 'OPERATIONAL',
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`[freelance-escrow-bidding-nextjs-ts-v2026-b50] Server running on port ${PORT}`);
});
