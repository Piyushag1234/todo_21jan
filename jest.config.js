module.exports = {
  transform: {
    '^.+\\.(t|j)sx?$': '@swc/jest',
  },
  transformIgnorePatterns: [
    '/node_modules/(?!nanoid).+\\.js$',
    '/node_modules/(?!nanoid).+\\.ts$',
    '/node_modules/(?!nanoid).+\\.tsx$',
  ],
  verbose: true,
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/src'],
  modulePaths: ['<rootDir>/src'],
  setupFilesAfterEnv: [
    '<rootDir>/jest.setup.js',
    '<rootDir>/jest.env.js',
    '<rootDir>jest.cleanup.js',
    'jest-canvas-mock',
  ],
  testRegex: '(/__tests__/.*|(\\.|/)(test|spec))\\.tsx?$',
  moduleDirectories: ['<rootDir>/src', 'node_modules'],
  moduleNameMapper: {
    '\\.(css|scss|less)$': 'identity-obj-proxy',
    '^image![a-zA-Z0-9$_-]+$': 'GlobalImageStub',
    '\\.(jpg|jpeg|png|gif|svg)$': '<rootDir>/src/helpers/__mocks__/file-mock.ts',
    '^@/(.*)$': '<rootDir>/src/$1',

    '/^components/(.*)$/': '<rootDir>/src/components/$1',
    '/^services/(.*)$/': '<rootDir>/src/services/$1',
    '^containers/(.*)$': '<rootDir>/src/containers/$1',
  },
  clearMocks: true,
  workerIdleMemoryLimit: '700MB',
  globals: {
    'ts-jest': {
      tsconfig: '<rootDir>/tsconfig.json',
    },
  },
  moduleFileExtensions: ['js', 'json', 'jsx', 'ts', 'tsx'],
  modulePathIgnorePatterns: ['/build/'],
  collectCoverage: true,
  coveragePathIgnorePatterns: ['<rootDir>/node_modules', '<rootDir>/build'],
  collectCoverageFrom: [
    'src/containers/ClearDataBrowser/**/*.{ts,tsx}',
    '!**/*.d.ts',
    '!**/test-helpers/**',
    '!**/.env/**',
    '!**/*.scss',
  ],
  coverageDirectory: 'coverage',
  coverageThreshold: {
    global: {
      branches: 32.6,
      functions: 28.9,
      lines: 28.5,
    },
  },
};
