/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
    // Menggunakan ts-jest untuk menjalankan TypeScript tests
    preset: 'ts-jest',

    // Environment untuk menjalankan tests (Node.js)
    testEnvironment: 'node',

    // Pattern untuk menemukan file test
    testMatch: ['**/*.test.ts'],

    // Coverage configuration
    collectCoverageFrom: [
        'src/**/*.ts',
        '!src/**/*.test.ts',
    ],

    // Verbose output untuk melihat detail setiap test
    verbose: true,
};
