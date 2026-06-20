import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const rootDir = join(__dirname, '..');

try {
  const assetsPath = join(rootDir, 'dist', 'client', 'assets');
  const files = readdirSync(assetsPath);
  
  // Find all JS files and get the largest one (main bundle)
  const jsFiles = files.filter(f => f.endsWith('.js'));
  const sizes = jsFiles.map(f => ({
    file: f,
    size: JSON.stringify(readFileSync(join(assetsPath, f))).length
  }));
  const mainJs = sizes.sort((a, b) => b.size - a.size)[0]?.file || jsFiles[0];
  
  const htmlContent = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Anniversary Premiere</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/assets/${mainJs}"></script>
  </body>
</html>`;

  writeFileSync(join(rootDir, 'dist', 'client', 'index.html'), htmlContent);
  console.log(`Generated index.html with entry point: ${mainJs}`);
} catch (error) {
  console.error('Error generating index.html:', error);
  process.exit(1);
}
