const ffmpeg = require('fluent-ffmpeg');
const fs = require('fs');
const path = require('path');
const archiver = require('archiver');
const { Readable } = require('stream');

exports.convertVideos = async (req, res) => {
  const files = req.files;
  const outputDir = path.join(__dirname, 'temp');
  const zipPath = path.join(__dirname, 'output.zip');

  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

  const convertPromises = files.map((file, index) => {
    return new Promise((resolve, reject) => {
      const inputStream = Readable.from(file.buffer);
      const outputPath = path.join(outputDir, `${path.parse(file.originalname).name}.mp3`);

      ffmpeg(inputStream)
        .format('mp3')
        .on('end', () => resolve())
        .on('error', err => reject(err))
        .save(outputPath);
    });
  });

  try {
    await Promise.all(convertPromises);

    const archive = archiver('zip', { zlib: { level: 9 } });
    const output = fs.createWriteStream(zipPath);

    output.on('close', () => {
      res.download(zipPath, 'converted_mp3s.zip', err => {
        fs.rmSync(outputDir, { recursive: true, force: true });
        fs.unlinkSync(zipPath);
      });
    });

    archive.pipe(output);
    archive.directory(outputDir, false);
    archive.finalize();
  } catch (err) {
    res.status(500).json({ error: 'Conversion failed', details: err.message });
  }
};
