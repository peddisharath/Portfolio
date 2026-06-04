const JimpMod = require('jimp');
const Jimp = JimpMod.Jimp || JimpMod.default || JimpMod;
const input = './src/assets/about.jpg';
const output = './src/assets/about.png';

(async () => {
  try {
    const img = await Jimp.read(input);
    const { width, height } = img.bitmap;
    const { intToRGBA, rgbaToInt } = JimpMod;
    img.scan(0, 0, width, height, function (x, y, idx) {
      const color = this.getPixelColor(x, y);
      const { r, g, b } = intToRGBA(color);
      if (r > 235 && g > 230 && b > 235) {
        this.setPixelColor(rgbaToInt(r, g, b, 0), x, y);
      }
    });
    img.write(output, (err) => {
      if (err) throw err;
      console.log('Wrote', output);
    });
  } catch (err) {
    console.error('Error processing image:', err);
    process.exit(1);
  }
})();
