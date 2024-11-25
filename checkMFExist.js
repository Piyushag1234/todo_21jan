/* eslint-disable @typescript-eslint/no-var-requires */
const https = require('https');

const mfVersion = require('./config/microFrontend-version');

const S3_INGESTION_DEV_URL = 'https://ingestion-ui-dev-http.internal.cleartax.co/';
const S3_INGESTION_SANDBOX_URL = 'https://ingestion-ui-sandbox-http.internal.cleartax.co/';
const S3_INGESTION_QA_URL = 'https://ingestion-ui-qa-http.internal.cleartax.co/';
const S3_INGESTION_PROD_URL = 'https://ingestion-ui-prod.clear.in/';

const S3_ENTERPRISE_APP_DEV_URL = 'https://app-dev-http.clear.in/';
const S3_ENTERPRISE_APP_QA_URL = 'https://app-qa-http.clear.in/';
const S3_ENTERPRISE_APP_SANDBOX_URL = 'https://app-sandbox.clear.in/';
const S3_ENTERPRISE_APP_PROD_URL = 'https://app.clear.in/';

const config = {
  local: {
    'ingestion-ui-remote': `IngestionUI@${S3_INGESTION_DEV_URL}ingestion/ingestion-ui-remote.js`,
    'enterprise-shell-remote': 'EnterpriseShell@http://localhost:8000/enterprise-shell-remote.js',
    'max-onboarding-remote': 'MaxOnboarding@http://localhost:3001/max-onboarding-remote.js',
    'notice-management-remote': `NoticeManagement@${baseUrls.S3_ENTERPRISE_APP_DEV_URL}notice-management/notice-management-remote.js`,
  },
  development: {
    'ingestion-ui-remote': `IngestionUI@${S3_INGESTION_DEV_URL}ingestion/ingestion-ui-remote.js`,
    'enterprise-shell-remote': `EnterpriseShell@${S3_ENTERPRISE_APP_DEV_URL}enterprise-shell-remote.js`,
    'max-onboarding-remote': `MaxOnboarding@${S3_ENTERPRISE_APP_DEV_URL}max-itc/max-onboarding/max-onboarding-remote.js`,
    'notice-management-remote': `NoticeManagement@${baseUrls.S3_ENTERPRISE_APP_DEV_URL}notice-management/notice-management-remote.js`,
  },
  sandbox: {
    'ingestion-ui-remote': `IngestionUI@${S3_INGESTION_SANDBOX_URL}ingestion/ingestion-ui-remote.js`,
    'enterprise-shell-remote': `EnterpriseShell@${S3_ENTERPRISE_APP_SANDBOX_URL}enterprise-shell-remote.js`,
    'max-onboarding-remote': `MaxOnboarding@${S3_ENTERPRISE_APP_SANDBOX_URL}max-itc/max-onboarding/max-onboarding-remote.js`,
    'notice-management-remote': `NoticeManagement@${baseUrls.S3_ENTERPRISE_APP_SANDBOX_URL}notice-management/notice-management-remote.js`,
  },
  qa: {
    'ingestion-ui-remote': `IngestionUI@${S3_INGESTION_QA_URL}ingestion/ingestion-ui-remote.js`,
    'enterprise-shell-remote': `EnterpriseShell@${S3_ENTERPRISE_APP_QA_URL}enterprise-shell-remote.js`,
    'max-onboarding-remote': `MaxOnboarding@${S3_ENTERPRISE_APP_QA_URL}max-itc/max-onboarding/max-onboarding-remote.js`,
    'notice-management-remote': `NoticeManagement@${baseUrls.S3_ENTERPRISE_APP_QA_URL}notice-management/notice-management-remote.js`,
  },
  production: {
    'ingestion-ui-remote': `IngestionUI@${S3_INGESTION_PROD_URL}ingestion/ingestion-ui-remote.js`,
    'enterprise-shell-remote': `EnterpriseShell@${S3_ENTERPRISE_APP_PROD_URL}enterprise-shell-remote.js`,
    'max-onboarding-remote': `MaxOnboarding@${S3_ENTERPRISE_APP_PROD_URL}max-itc/max-onboarding/max-onboarding-remote.js`,
    'notice-management-remote': `NoticeManagement@${baseUrls.S3_ENTERPRISE_APP_PROD_URL}notice-management/notice-management-remote.js`,
  },
};

function getVersionName(version) {
  return version.replace(/\.|-/g, '_');
}

const versionedRemotes = ['ingestion-ui-remote'];

function getMFVersionedRemotesPath(mfRemotes, mfVersions) {
  const newRemotes = {};
  Object.keys(mfVersions).forEach((key) => {
    const version = mfVersions[key].replace('^', '').replace('~', '');
    const versionName = getVersionName(version);
    if (versionedRemotes.includes(key)) {
      const remotePath = mfRemotes[key];
      const slashLastIndex = remotePath.lastIndexOf('/');
      newRemotes[key] = `${remotePath.slice(0, slashLastIndex)}/${version}${remotePath.slice(slashLastIndex)}`
        .replace('@', `_${versionName}@`)
        .replace('-remote.js', `-${versionName}-remote.js`);
    } else
      newRemotes[key] = mfRemotes[key]
        .replace('@', `_${versionName}@`)
        .replace('-remote.js', `-${versionName}-remote.js`);
  });
  return { ...mfRemotes, ...newRemotes };
}

(function checkMfVersion() {
  const DEPLOY_ENV = (process.env.DEPLOY_ENV || 'DEVELOPMENT').toLowerCase();
  console.log('DEPLOY_ENV', DEPLOY_ENV);
  const remotes = getMFVersionedRemotesPath({ ...config[DEPLOY_ENV] }, mfVersion.mfVersion);
  Object.keys(remotes).forEach((depMFKey) => {
    const depMF = remotes[depMFKey];
    if (mfVersion.mfVersion[depMFKey]) {
      const url = depMF.split('@')[1];
      const req = https
        .get(url, (res) => {
          console.log('MFE url', url);
          if (res.statusCode !== 200) {
            console.log('not a 200 status', res.statusCode);
            throw new Error(`File doesn't exist ${res.statusCode}`);
          }
          console.log('success', res.statusCode);
        })
        .on('error', (err) => {
          console.log('Error: ', err);
          throw new Error(`File doesn't exist error`);
        })
        .end();
    }
  });
})();
