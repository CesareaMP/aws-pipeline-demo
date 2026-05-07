const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>AWS Pipeline Demo - Cesar</title>
        <style>
          body { font-family: sans-serif; text-align: center; padding: 50px; background: #232f3e; color: white; }
          h1 { color: #ff9900; }
          .version { font-size: 2em; margin: 20px; }
        </style>
      </head>
      <body>
        <h1>Despliegue Continuo con AWS</h1>
        <p>Aplicacion desplegada con CodePipeline + Elastic Beanstalk</p>
        <div class="version">Version 1.0</div>
        <p>Autor: Cesar</p>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`App corriendo en puerto ${port}`);
});
