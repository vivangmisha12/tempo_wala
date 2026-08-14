const fs = require('fs');
const txt = fs.readFileSync('yt_scraped.json', 'utf8');
const data = JSON.parse(txt);

let message = "No message";
function searchMessage(obj) {
  if (!obj || typeof obj !== 'object') return;
  if (obj.messageRenderer) {
    const textRuns = obj.messageRenderer.text?.runs;
    if (textRuns && textRuns.length > 0) {
      message = textRuns[0].text;
    } else if (obj.messageRenderer.text?.simpleText) {
      message = obj.messageRenderer.text.simpleText;
    }
  }
  Object.values(obj).forEach(searchMessage);
}
searchMessage(data);
console.log('Message:', message);
