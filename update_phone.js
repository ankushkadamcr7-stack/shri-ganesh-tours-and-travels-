import fs from 'fs';
import path from 'path';

const files = [
  'src/components/Navbar.tsx',
  'src/components/Hero.tsx',
  'src/components/Services.tsx',
  'src/components/Destinations.tsx',
  'src/components/Contact.tsx',
  'src/components/Footer.tsx',
  'src/components/BookingForm.tsx',
  'src/components/CarFleet.tsx',
  'src/components/FloatingButtons.tsx',
  'src/components/PopularRoutes.tsx'
];

files.forEach(file => {
  const filePath = path.join(process.cwd(), file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/9892676143/g, '9637355181');
    content = content.replace(/98926 76143/g, '96373 55181');
    fs.writeFileSync(filePath, content);
    console.log(`Updated ${file}`);
  }
});
