/** Load the bundled Radeon Cloud onboarding skill. */
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const PACKAGE_ROOT = dirname(fileURLToPath(new URL('../package.json', import.meta.url)));
function withoutFrontmatter(markdown) {
    if (!markdown.startsWith('---\n'))
        return markdown.trim();
    const end = markdown.indexOf('\n---\n', 4);
    return (end === -1 ? markdown : markdown.slice(end + 5)).trim();
}
/** Materialize the installed package's guided onboarding skill. */
export async function loadRadeonCloudSkill() {
    const name = 'radeon-cloud-connect';
    const directory = join(PACKAGE_ROOT, 'skills', name);
    const description = 'Connect DeepSeek Harness to a Radeon Cloud instance from copied SSH access text with safe key and config automation.';
    return {
        name,
        description,
        whenToUse: 'Use when the user wants to set up, reconnect, inspect, or troubleshoot a Radeon Cloud SSH development environment.',
        source: 'runtime',
        path: join(directory, 'SKILL.md'),
        content: withoutFrontmatter(await readFile(join(directory, 'SKILL.md'), 'utf8')),
        metadata: {
            provider: 'dsh-radeon-cloud',
            resourceBase: directory,
        },
    };
}
//# sourceMappingURL=skills.js.map