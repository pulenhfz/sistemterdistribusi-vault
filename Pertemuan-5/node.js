import { Server } from 'socket.io';
import { io as ioClient } from 'socket.io-client';
import express from 'express';

const app = express();
const args = process.argv.slice(2);
const port = parseInt(args[0], 10);
const targetPorts = args.slice(1).map(p => parseInt(p, 10));

if (isNaN(port)) {
  console.error("Harap tentukan port untuk node ini.");
  console.error("Contoh: node node.js 3000 3001");
  process.exit(1);
}

let logicalClock = 0;
const nodeId = `Node-${port}`;

const server = app.listen(port, () => {
  console.log(`[${nodeId}] Berjalan di port ${port}`);
  console.log(`[${nodeId}] Logical Clock Awal: ${logicalClock}`);
});

const ioServer = new Server(server);

ioServer.on('connection', (socket) => {
  console.log(`[${nodeId}] Menerima koneksi baru dari node lain.`);

  socket.on('message', (data) => {
    const { sender, message, timestamp } = data;
    const oldClock = logicalClock;

    // Aturan Lamport saat menerima pesan
    logicalClock = Math.max(logicalClock, timestamp) + 1;

    console.log(`\n[${nodeId}] --- Pesan Diterima ---`);
    console.log(`[${nodeId}] Dari : ${sender}`);
    console.log(`[${nodeId}] Pesan : "${message}"`);
    console.log(`[${nodeId}] Timestamp : ${timestamp}`);
    console.log(`[${nodeId}] Clock : ${oldClock} -> ${logicalClock}`);
  });
});

setTimeout(() => {
  targetPorts.forEach(targetPort => {
    const socket = ioClient(`http://localhost:${targetPort}`);

    socket.on('connect', () => {
      console.log(`[${nodeId}] Terhubung ke Node di port ${targetPort}`);

      const sendMessage = () => {
        // Aturan Lamport sebelum mengirim pesan
        logicalClock++;
        const msg = `Halo dari ${nodeId}`;

        console.log(`\n[${nodeId}] --- Mengirim Pesan ---`);
        console.log(`[${nodeId}] Ke Node : port ${targetPort}`);
        console.log(`[${nodeId}] Timestamp : ${logicalClock}`);

        socket.emit('message', {
          sender: nodeId,
          message: msg,
          timestamp: logicalClock
        });
      };

      sendMessage();
      const timer = setInterval(sendMessage, Math.random() * 5000 + 3000);
      socket.on('disconnect', () => clearInterval(timer));
    });

    socket.on('connect_error', () => {
      console.log(`[${nodeId}] Gagal terhubung ke port ${targetPort}`);
    });
  });
}, 2000);