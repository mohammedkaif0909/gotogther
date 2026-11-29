import net from 'net';

const socket = net.createConnection(5432, 'db.nqkteqjlslygjgsllgrk.supabase.co', () => {
  console.log('TCP Connected to direct Supabase!');
  socket.destroy();
});

socket.on('error', (err) => {
  console.error('TCP Connect error:', err.message);
});
