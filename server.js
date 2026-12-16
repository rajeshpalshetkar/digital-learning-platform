const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const rootDir = path.resolve(__dirname);

app.use('/digital-learning-platform', express.static(rootDir));
app.use(express.static(rootDir));

app.listen(PORT, HOST, () => {
  console.log(`Digital Learning Academy listening on http://${HOST}:${PORT}`);
});
