const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const backendDir = path.resolve(__dirname, '..');
const envLocalPath = path.join(backendDir, '.env.local');
const envExamplePath = path.join(backendDir, '.env.example');

console.log('🚀 Starting Backend Environment Setup...\n');

// 1. Create .env.local if it doesn't exist
if (!fs.existsSync(envLocalPath)) {
  console.log('⚠️  .env.local not found. Creating from .env.example...');
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envLocalPath);
    console.log('✅ Created .env.local successfully.');
  } else {
    console.error('❌ .env.example is missing! Cannot create .env.local.');
    process.exit(1);
  }
} else {
  console.log('✅ .env.local already exists.');
}

// 2. Install Dependencies
console.log('\n📦 Installing dependencies...');
try {
  execSync('pnpm install', { cwd: backendDir, stdio: 'inherit' });
} catch (error) {
  console.error('❌ Failed to install dependencies.');
  process.exit(1);
}

// 3. Database Sync / Setup
console.log('\n🗄️  Setting up the database (Prisma db push)...');
console.log('ℹ️  Make sure your MySQL server is running and the credentials in .env.local are correct!');
try {
  // Using dotenv to load .env.local during the prisma command
  execSync('npx dotenv -e .env.local -- npx prisma db push', { cwd: backendDir, stdio: 'inherit' });
  console.log('✅ Database synced successfully!');
} catch (error) {
  console.error('\n❌ Database setup failed. Please check your MySQL connection and credentials in .env.local.');
  console.log('Make sure MySQL is running on your machine (Arch Linux, Windows, or Mac).');
  process.exit(1);
}

// 4. Generate Prisma Client
console.log('\n⚙️  Generating Prisma Client...');
try {
  execSync('npx dotenv -e .env.local -- npx prisma generate', { cwd: backendDir, stdio: 'inherit' });
  console.log('✅ Prisma client generated successfully!');
} catch (error) {
  console.error('❌ Failed to generate Prisma client.');
  process.exit(1);
}

console.log('\n🎉 Setup complete! You can now start the backend with `pnpm run dev`.');
