import type { Config } from 'jest';

const config: Config = {
    testEnvironment: 'node',                 // 'jsdom' si tu testes du DOM/React
    transform: {
        '^.+\\.(t|j)sx?$': '@swc/jest',
    },
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
    testMatch: ['**/__tests__/**/*.(spec|test).ts?(x)', '**/?(*.)+(spec|test).ts?(x)'],
    moduleNameMapper: { '^@src/(.*)$': '<rootDir>/src/$1' },
    collectCoverageFrom: ['src/**/*.{ts,tsx}'],
    coverageDirectory: 'coverage'
};

export default config;
