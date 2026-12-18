const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(express.static("public"));
app.get("/health", (_req, res) => res.json({ ok: true, service: "MY DREAM CITY" }));

// Prototype room state lives in memory. It resets when the free server restarts.
const rooms = new Map();

io.on("connection", (socket) => {
  let currentRoom = null;

  socket.on("join-room", (roomName) => {
    const room = String(roomName || "my-city-room").slice(0, 40);
    if (currentRoom) socket.leave(currentRoom);
    currentRoom = room;
    socket.join(room);
    if (!rooms.has(room)) rooms.set(room, { players: new Map(), buildings: [] });
    const state = rooms.get(room);
    state.players.set(socket.id, { id: socket.id, x: 0, z: 12 });
    socket.emit("players", [...state.players.values()]);
    socket.emit("existing-buildings", state.buildings);
    socket.to(room).emit("player-joined", { id: socket.id, x: 0, z: 12 });
  });

  socket.on("move", (data) => {
    if (!currentRoom || !rooms.has(currentRoom)) return;
    const x = Number(data?.x), z = Number(data?.z);
    if (!Number.isFinite(x) || !Number.isFinite(z)) return;
    const p = rooms.get(currentRoom).players.get(socket.id);
    if (!p) return;
    p.x = Math.max(-1000, Math.min(1000, x));
    p.z = Math.max(-1000, Math.min(1000, z));
    socket.to(currentRoom).emit("player-moved", p);
  });

  socket.on("build", (data) => {
    if (!currentRoom || !rooms.has(currentRoom)) return;
    const allowed = ["house", "shop", "school", "clinic", "restaurant"];
    const kind = String(data?.kind || "");
    const x = Number(data?.x), z = Number(data?.z);
    if (!allowed.includes(kind) || !Number.isFinite(x) || !Number.isFinite(z)) return;
    const building = { kind, x: Math.max(-1000, Math.min(1000, x)), z: Math.max(-1000, Math.min(1000, z)) };
    rooms.get(currentRoom).buildings.push(building);
    io.to(currentRoom).emit("building-added", building);
  });

  socket.on("disconnect", () => {
    if (!currentRoom || !rooms.has(currentRoom)) return;
    rooms.get(currentRoom).players.delete(socket.id);
    socket.to(currentRoom).emit("player-left", socket.id);
  });
});

const port = process.env.PORT || 3000;
server.listen(port, "0.0.0.0", () => console.log(`MY DREAM CITY server listening on ${port}`));
