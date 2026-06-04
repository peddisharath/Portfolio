const Jimp = require('jimp');
const input = './src/assets/about.jpg';
const output = './src/assets/about.png';

(async () => {
  try {
    const img = await Jimp.read(input);
    img.rgba(true);
    const { width, height } = img.bitmap;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idxColor = img.getPixelColor(x, y);
        const { r, g, b, a } = Jimp.intToRGBA(idxColor);
        // If pixel is near-white / very light, make it transparent
        if (r > 235 && g > 230 && b > 235) {
          img.setPixelColor(Jimp.rgbaToInt(r, g, b, 0), x, y);
        }
      }
    }
    // Soften edges slightly (small blur)
    img.blur(1);
    await img.writeAsync(output);
    console.log('Wrote', output);
  } catch (err) {
    console.error('Error processing image:', err);
    process.exit(1);
  }
})();
