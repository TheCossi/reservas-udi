import bcrypt from 'bcryptjs';

async function generarHash() {
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash('123456', salt);
  console.log('Hash generado:', hash);
}

generarHash();
