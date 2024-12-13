export enum DATA_BROWSER_TENANT {
  GL_STREAM = 'GL_STREAM',
}

export enum DATA_BROWSER_PRODUCT {
  GL_STREAM = 'GL_STREAM',
}

// Down
export const GL_RECON_DOWNLOAD_CONFIG = {
  onStart: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_DOWNLOAD',
      product: 'DATA_BROWSER',
    },
  },
  onFinish: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_DOWNLOAD',
      product: 'DATA_BROWSER',
    },
  },
};
