const proxies = {
  "/pfapi": {
    target: "https://platformapi-dev-http.internal.cleartax.co",
    // pathRewrite: { '^/pfapi': '' },
    secure: false,
    changeOrigin: true,
  },
  "/api/ingestion": {
    target: "https://app-dev-http.clear.in",
    pathRewrite: { "^/": "" },
    secure: false,
    changeOrigin: true,
  },
};

module.exports = { proxies };
