import { getErrorMessageForToast } from './errorUtils';

describe('getErrorMessageForToast', () => {
  // Test case for undefined error message
  it('should return default message when error is undefined', () => {
    const result = getErrorMessageForToast(undefined);

    expect(result).toEqual({
      errorHeader: 'Error processing your request',
      message: 'We faced some issue processing your Request',
    });
  });

  // Test case for error with undefined message
  it('should return default message when error message is undefined', () => {
    const error = { message: undefined as any } as Error;
    const result = getErrorMessageForToast(error);

    expect(result).toEqual({
      errorHeader: 'Error processing your request',
      message: 'We faced some issue processing your Request',
    });
  });

  // Test case for error with an empty string as the message
  it('should return an empty message if error message is an empty string', () => {
    const error = new Error(''); // Error with an empty message
    const result = getErrorMessageForToast(error);

    expect(result).toEqual({
      errorHeader: 'Error processing your request',
      message: '', // This matches the function's current behavior
    });
  });

  // Test case for error with a valid message
  it('should return the provided error message', () => {
    const error = new Error('An unexpected error occurred');
    const result = getErrorMessageForToast(error);

    expect(result).toEqual({
      errorHeader: 'Error processing your request',
      message: 'An unexpected error occurred',
    });
  });
});
