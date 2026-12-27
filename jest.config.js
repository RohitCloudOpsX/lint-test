module.exports = {
    rootDir: '.',

    testEnvironment: 'node',

    testMatch: [
        '<rootDir>/tests/**/*.test.js'
    ],

    modulePathIgnorePatterns: [
        '<rootDir>/.nvm/',
        '<rootDir>/node_modules/'
    ],

    collectCoverageFrom: [
        'src/**/*.js'
    ],

    coverageDirectory: 'coverage',

    verbose: true
};
