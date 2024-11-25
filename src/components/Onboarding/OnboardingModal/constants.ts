type GLStreamModalContent = {
  headerTag: string;
  header: string;
  descriptions: string[];
  action?: {
    text: string;
  };
  image: string;
};
export const GL_STREAM_NOT_ENABLED_CONTENT: GLStreamModalContent = {
  headerTag: 'Permission Denied',
  header: 'You don’t have permission to access the GL stream',
  descriptions: ['Please reach out to your admin and ask them to enable the GL stream'],
  image: 'https://assets.clear.in/cleartax/images/1727336289_group43.png',
};

export const GL_STREAM_NOT_ENABLED_WORKSPACE_OWNER_CONTENT: GLStreamModalContent = {
  headerTag: 'Getting Started',
  header: 'Welcome to GL Stream your 1-stop data tool.',
  descriptions: [
    'Experience the magic of data browser where all your data are unified including GLs and the assurance your registers are clean and perfect through Trial Balance and Recon.',
    'Kick-start your journey to unlock this powerful tool!',
  ],
  action: {
    text: 'Enter GL Stream',
  },
  image: 'https://assets.clear.in/cleartax/images/1725538371_forreference.png',
};
