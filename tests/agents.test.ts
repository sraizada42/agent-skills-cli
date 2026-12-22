import { homedir } from 'os';
import { describe, expect, it } from 'vitest';
import { agentsSupporting, getAllAgentDiscoveryPaths, getInstallPath } from '../src/cli/agents.js';

describe('skill agents', () => {
    it('registers project and user paths for Rovo Dev CLI skill installation and discovery', () => {
        const projectDir = '.rovodev/skills';
        const globalDir = `${homedir()}/.rovodev/skills`;

        expect(agentsSupporting('skill')).toContain('rovodev');
        expect(getInstallPath('rovodev', false)).toBe(projectDir);
        expect(getInstallPath('rovodev', true)).toBe(globalDir);
        expect(getAllAgentDiscoveryPaths()).toEqual(expect.arrayContaining([projectDir, globalDir]));
    });
});
