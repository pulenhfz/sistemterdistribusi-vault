async function testMicroservices() {
  const GATEWAY_URL = 'http://localhost:3000';

  console.log('\n--- 1. Menguji API Gateway: Ambil Semua Users ---');

  try {
    const resUsers = await fetch(`${GATEWAY_URL}/api/users`);
    const dataUsers = await resUsers.json();
    console.log('Response /api/users:', dataUsers);
  } catch (e) {
    console.error('Error memanggil API Gateway:', e);
  }

  console.log('\n--- 2. Menguji API Gateway: Agregasi Data User & Orders (User ID 1) ---');

  try {
    const resDetails = await fetch(`${GATEWAY_URL}/api/users/1/details`);
    const dataDetails = await resDetails.json();
    console.log(
      'Response /api/users/1/details:\n',
      JSON.stringify(dataDetails, null, 2)
    );
  } catch (e) {
    console.error('Error memanggil API Gateway:', e);
  }
}

// Menjalankan pengujian
testMicroservices();