interface ERROR_CONFIG {
  errorHeader: string;
  message: string;
}
export const getErrorMessageForToast = (error?: Error): ERROR_CONFIG => {
  return {
    errorHeader: 'Error processing your request',
    message: error?.message ?? 'We faced some issue processing your Request',
  };
};
