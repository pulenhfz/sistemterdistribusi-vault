import { Server } from 'socket.io';
import { io as ioClient } from 'socket.io-client';
import express from 'express';

const app = express();
const args = process.argv.slice(2);
const port = parseInt(args[0], 10);
const timezoneName = args[1];
const targetPorts = args.slice(2).map(p => parseInt(p, 10));

if (isNaN(port) || !timezoneName) {
  console.error("Harap tentukan port dan zona waktu.");
  console.error("Contoh: node node_versi2.js 3001 WIB 3002");
  process.exit(1);
}

// Offset simulasi relatif terhadap WIB
let timeOffset = 0;
if (timezoneName.toUpperCase() === 'WITA') {
  timeOffset = 1 * 60 * 60 * 1000;
}
if (timezoneName.toUpperCase() === 'WIT') {
  timeOffset = 2 * 60 * 60 * 1000;
}

function getSimulatedPhysicalTime() {
  const now = new Date(Date.now() + timeOffset);
  const tanggal = String(now.getUTCDate()).padStart(2, '0');
  const bulan = String(now.getUTCMonth() + 1).padStart(2, '0');
  const tahun = now.getUTCFullYear();
  const waktu = now.toISOString().substring(11, 19);

  return `${tanggal}-${bulan}-${tahun} ${waktu} ${timezoneName.toUpperCase()}`;
}

let logicalClock = 0;
const nodeId = `Node-${timezoneName.toUpperCase()}`;

const server = app.listen(port, () => {
  console.log(`[${nodeId}] Berjalan di port ${port}`);
  console.log(`[${nodeId}] Jam Fisik Saat Ini: ${getSimulatedPhysicalTime()}`);
  console.log(`[${nodeId}] Logical Clock Awal: ${logicalClock}`);
});

const ioServer = new Server(server);

ioServer.on('connection', (socket) => {
  socket.on('message', (data) => {
    const { sender, message, physicalTimestamp, logicalTimestamp } = data;
    const oldClock = logicalClock;

    logicalClock = Math.max(logicalClock, logicalTimestamp) + 1;

    console.log('\n================ PESAN DITERIMA ================');
    console.log(`Dari  : ${sender}`);
    console.log(`Pesan : "${message}"`);
    console.log('--- Perbandingan Waktu ---');
    console.log(`Dikirim (Fisik): ${physicalTimestamp}`);
    console.log(`Diterima (Fisik): ${getSimulatedPhysicalTime()}`);
    console.log('\n>> LOGICAL CLOCK MENYELAMATKAN URUTAN <<');
    console.log(`Logical Clock di-update: ${oldClock} -> ${logicalClock}`);
    console.log('================================================\n');
  });
});

setTimeout(() => {
  targetPorts.forEach(targetPort => {
    const socket = ioClient(`http://localhost:${targetPort}`);

    socket.on('connect', () => {
      console.log(`[${nodeId}] Terhubung ke target di port ${targetPort}`);

      const sendMessage = () => {
        logicalClock++;
        const msg = `Laporan data dari ${timezoneName}`;
        const physicalTime = getSimulatedPhysicalTime();

        console.log('\n--- MENGIRIM PESAN ---');
        console.log(`Ke port       : ${targetPort}`);
        console.log(`Waktu Fisik   : ${physicalTime}`);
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

    socket.on('connect_error', () => {});
  });
}, 2000);