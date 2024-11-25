import { log } from './logUtils';

describe('log', () => {
  // Mock console.error before each test
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(jest.fn());
  });

  // Restore console.error after each test
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should call console.error with the provided message', () => {
    const message = 'Test error message';

    log(message);

    // Check that console.error was called with the correct argument
    expect(console.error).toHaveBeenCalledWith(message);
  });
});
