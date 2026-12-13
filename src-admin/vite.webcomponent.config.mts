import { checkManifest, type WebComponentText } from '@iobroker/web-components';
import { readFileSync } from 'node:fs';
import type { Plugin, UserConfig } from 'vite';

import {
    buildManifest,
    ELEMENT_WORDS,
    MANIFEST_FILE,
    MANIFEST_WORDS,
    MODULE_PATH,
    TAG,
} from './src/webcomponent/manifest.ts';

/**
 * The web component `<iob-samsung-tizen-remote>`: one ES module, `admin/webcomponents/samsung-remote.js`,
 * and its manifest `samsung-remote.json` next to it, which every host reads from `/adapter/samsung_tizen/`.
 * No module federation and no React: the host gives the element nothing but the socket.
 *
 * Built by `npm run build:admin` (tasks.js), which then writes the short form of the manifest into
 * `common.webComponents` of `io-package.json` (`iob-web-components sync-io-package`).
 */

const LANGUAGES = ['en', 'de', 'ru', 'pt', 'nl', 'fr', 'it', 'es', 'pl', 'uk', 'zh-cn'];

/** The words of the translations of the remote control tab (`src/i18n`) - only these keys, by language */
function pickWords(keys: string[]): Record<string, Record<string, string>> {
    const picked: Record<string, Record<string, string>> = {};
    for (const lang of LANGUAGES) {
        const dictionary = JSON.parse(
            readFileSync(new URL(`./src/i18n/${lang}.json`, import.meta.url), 'utf8'),
        ) as Record<string, string>;
        picked[lang] = {};
        for (const key of keys) {
            if (dictionary[key]) {
                picked[lang][key] = dictionary[key];
            }
        }
    }
    return picked;
}

/** Writes `samsung-remote.json` next to the module, with the words in every language */
function manifestFile(): Plugin {
    return {
        name: 'samsung-remote-manifest',
        generateBundle() {
            const picked = pickWords(MANIFEST_WORDS);
            const manifest = buildManifest(key => {
                const all: Record<string, string> = {};
                for (const lang of LANGUAGES) {
                    if (picked[lang][key]) {
                        all[lang] = picked[lang][key];
                    }
                }
                if (!all.en) {
                    this.error(`The word "${key}" of the manifest has no English text`);
                }
                return all as WebComponentText;
            });
            const problem = checkManifest(manifest);
            if (problem) {
                this.error(`${MANIFEST_FILE}: ${problem}`);
            }
            this.emitFile({ type: 'asset', fileName: MANIFEST_FILE, source: `${JSON.stringify(manifest, null, 4)}\n` });
        },
    };
}

const config: UserConfig = {
    plugins: [manifestFile()],
    publicDir: false,
    define: {
        __SAMSUNG_WORDS__: JSON.stringify(pickWords(ELEMENT_WORDS)),
        __SAMSUNG_TAG__: JSON.stringify(TAG),
    },
    build: {
        target: 'es2022',
        // straight into the admin folder, which is committed and shipped like admin/custom
        outDir: `../admin/${MODULE_PATH.split('/')[0]}`,
        emptyOutDir: true,
        minify: true,
        lib: {
            entry: './src/webcomponent/remote.ts',
            formats: ['es'],
            fileName: (): string => MODULE_PATH.split('/')[1],
        },
        rollupOptions: {
            // library mode keeps whitespace for the bundler of a consumer; this module is loaded as it is
            output: { minify: true },
        },
    },
};

export default config;
