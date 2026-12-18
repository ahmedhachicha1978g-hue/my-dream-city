MY DREAM CITY — Socket.IO server starter

DEPLOY ON RENDER
1. Create a GitHub repository and upload all files/folders in this ZIP (server.js, package.json, render.yaml, public/).
2. In Render, choose New + -> Web Service, connect the GitHub repository.
3. Render should detect Node. Set Build Command: npm install and Start Command: npm start.
4. Choose the Free plan and click Deploy.
5. When deployment finishes, open the Render URL. The game page is served at the root URL.
6. Open the URL in two separate browsers/devices. Enter the same room name and click Create / Join. Players in that room should see each other.

CURRENT LIMITATIONS
- This is an initial real Socket.IO multiplayer server starter, not the complete finished game.
- The server shares player positions and newly built structures between connected players.
- Room state is in server memory and resets when the server restarts/sleeps. No permanent accounts, secure money, or database persistence yet.
- The current prototype's daily reward/money are browser-local and are not server-authoritative.
- Free hosting may sleep when idle and may have usage limits.
- Do not publish personal information. Add authentication, moderation, server-side economy validation, persistent database, and security checks before opening it widely to the public.
