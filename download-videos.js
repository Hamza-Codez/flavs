const https = require('https');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const videos = [
  { url: "https://pixabay.com/videos/download/video-247926_medium.mp4", name: "bg1.mp4" },
  { url: "https://pixabay.com/videos/download/video-227134_medium.mp4", name: "bg2.mp4" },
  { url: "https://www.pexels.com/download/video/9574814/", name: "bg3.mp4" },
  { url: "https://www.pexels.com/download/video/9701461/", name: "bg4.mp4" },
  { url: "https://www.pexels.com/download/video/2961776/", name: "bg5.mp4" },
  { url: "https://www.pexels.com/download/video/4035168/", name: "bg6.mp4" }
];

const dir = path.join(__dirname, 'public', 'assets', 'videos');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

function download(urlStr, dest, redirectCount = 0) {
  if (redirectCount > 5) {
    console.error('Too many redirects for', dest);
    return;
  }
  
  const options = {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
  };

  https.get(urlStr, options, (res) => {
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
      const newUrl = new URL(res.headers.location, urlStr).href;
      console.log(`Redirecting to ${newUrl}`);
      download(newUrl, dest, redirectCount + 1);
      return;
    }

    if (res.statusCode !== 200) {
      console.error(`Failed to download ${urlStr}, status code: ${res.statusCode}`);
      return;
    }

    const file = fs.createWriteStream(dest);
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log(`Downloaded ${dest}`);
    });
  }).on('error', (err) => {
    console.error('Error downloading', urlStr, err.message);
  });
}

videos.forEach(v => {
  download(v.url, path.join(dir, v.name));
});
