import { Server } from 'socket.io';
import { io as ioClient } from 'socket.io-client';
import express from 'express';

const app = express();
const args = process.argv.slice(2);
const localPort = parseInt(args[0], 10);
const targetNodes = args.slice(1);

if (isNaN(localPort)) {
  console.error("Harap tentukan port lokal.");
  console.error("Contoh: node node_jaringan.js 3000 192.168.1.11:3001");
  process.exit(1);
}

let logicalClock = 0;
const nodeId = `Node-${localPort}`;

// Binding 0.0.0.0 memungkinkan server menerima koneksi dari antarmuka jaringan
const server = app.listen(localPort, '0.0.0.0', () => {
  console.log(`[${nodeId}] Berjalan di port ${localPort}`);
  console.log(`[${nodeId}] Waktu Sistem: ${new Date().toLocaleTimeString()}`);
  console.log(`[${nodeId}] Logical Clock Awal: ${logicalClock}`);
});

const ioServer = new Server(server);

ioServer.on('connection', (socket) => {
  console.log(`[${nodeId}] Menerima koneksi dari node lain.`);

  socket.on('message', (data) => {
    const { sender, message, physicalTimestamp, logicalTimestamp } = data;
    const oldClock = logicalClock;

    logicalClock = Math.max(logicalClock, logicalTimestamp) + 1;
    const timeReceived = new Date().toLocaleTimeString();

    console.log('\n================ PESAN DITERIMA ================');
    console.log(`Dari : ${sender}`);
    console.log(`Pesan : "${message}"`);
    console.log('--- Perbandingan Waktu ---');
    console.log(`Dikirim (Fisik) : ${physicalTimestamp}`);
    console.log(`Diterima(Fisik) : ${timeReceived}`);
    console.log('\n>> LOGICAL CLOCK MENYELAMATKAN URUTAN <<');
    console.log(`Logical Clock di-update: ${oldClock} -> ${logicalClock}`);
    console.log('================================================\n');
  });
});

setTimeout(() => {
  targetNodes.forEach(target => {
    const url = target.includes('http') ? target : `http://${target}`;
    const socket = ioClient(url);

    socket.on('connect', () => {
      console.log(`[${nodeId}] Berhasil terhubung ke node target: ${target}`);

      const sendMessage = () => {
        logicalClock++;
        const msg = `Halo dari ${nodeId}`;
        const physicalTime = new Date().toLocaleTimeString();

        console.log('\n--- MENGIRIM PESAN ---');
        console.log(`Ke Target : ${target}`);
        console.log(`Waktu Fisik : ${physicalTime}`);
        console.log(`Logical Clock : ${logicalClock}`);
        console.log('----------------------');

        socket.emit('message', {
          sender: nodeId,
          message: msg,
          physicalTimestamp: physicalTime,
          logicalTimestamp: logicalClock
        });
      };

      sendMessage();
      const timer = setInterval(sendMessage, Math.random() * 5000 + 4000);
      socket.on('disconnect', () => clearInterval(timer));
    });

    socket.on('connect_error', () => {
      console.log(`[${nodeId}] Gagal terhubung ke ${target} - Menunggu target aktif...`);
    });
  });
}, 2000);