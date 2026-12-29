const cluster = require('cluster');
const os = require('os');

const numCPUs = os.cpus().length;

const startServer = (app, PORT) => {
  if (cluster.isPrimary) {
    console.log(`Primary Process ${process.pid} is running`);
    console.log(`Setting up server clusters for ${numCPUs} CPUs...`);

    for (let i = 0; i < numCPUs; i++) {
      cluster.fork();
    }

    cluster.on('exit', (worker, code, signal) => {
      console.log(`Worker ${worker.process.pid} died. Spawning a new worker...`);
      cluster.fork();
    });
  } else {
    app.listen(PORT, () => {
      console.log(`Worker Process ${process.pid} started and listening on port ${PORT}`);
    });
  }
};

module.exports = startServer;