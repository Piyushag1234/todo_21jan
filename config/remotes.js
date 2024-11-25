module.exports = {
  local: {
    remote: 'RemoteApp@http://localhost:8001/remoteEntry.js',
    shell: 'HostApp@http://localhost:8000/remoteEntry.js',
  },
  development: {
    remote: 'RemoteApp@http://localhost:3001/remoteEntry.js',
    shell: 'HostApp@http://localhost:3000/remoteEntry.js',
  },
  staging: {
    remote: 'RemoteApp@http://localhost:8001/remoteEntry.js',
    shell: 'HostApp@http://localhost:8000/remoteEntry.js',
  },
  production: {
    remote: 'RemoteApp@http://localhost:8001/remoteEntry.js',
    shell: 'HostApp@http://localhost:8000/remoteEntry.js',
  },
};
