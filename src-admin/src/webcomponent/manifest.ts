/**
 * The manifest of `<iob-samsung-tizen-remote>`.
 *
 * Run by the build only (`vite.webcomponent.config.mts`): it writes the manifest as `samsung-remote.json`
 * next to the module in `admin/webcomponents/`, and `common.webComponents` of `io-package.json` names that
 * file. A host reads it for its palette and its settings without loading the module.
 */
import type { WebComponentManifest, WebComponentText } from '@iobroker/web-components';

export const TAG = 'iob-samsung-tizen-remote';

/** The module the build writes, relative to the admin folder of the adapter */
export const MODULE_PATH = 'webcomponents/samsung-remote.js';

/** The manifest the build writes next to the module */
export const MANIFEST_FILE = 'samsung-remote.json';

/** The words of the manifest, from `src/i18n`: in every language, hosts translate them themselves */
export const MANIFEST_WORDS = [
    'custom_samsung_wc_name',
    'custom_samsung_wc_description',
    'custom_samsung_wc_instance',
    'custom_samsung_wc_look',
    'custom_samsung_wc_look_dark',
    'custom_samsung_wc_look_theme',
    'custom_samsung_wc_media',
    'custom_samsung_wc_apps',
    'custom_samsung_wc_scenes',
];

/** The words the element shows - the texts of the remote control tab */
export const ELEMENT_WORDS = [
    'custom_samsung_up',
    'custom_samsung_down',
    'custom_samsung_left',
    'custom_samsung_right',
    'custom_samsung_power',
    'custom_samsung_wake',
    'custom_samsung_source',
    'custom_samsung_menu',
    'custom_samsung_info',
    'custom_samsung_back',
    'custom_samsung_home',
    'custom_samsung_mute',
    'custom_samsung_volume_up',
    'custom_samsung_volume_down',
    'custom_samsung_channel_up',
    'custom_samsung_channel_down',
    'custom_samsung_rewind',
    'custom_samsung_play',
    'custom_samsung_pause',
    'custom_samsung_stop',
    'custom_samsung_forward',
    'custom_samsung_state_on',
    'custom_samsung_state_off',
    'custom_samsung_state_unknown',
    'custom_samsung_not_alive',
    'custom_samsung_no_answer',
    'custom_samsung_apps_reload',
];

/**
 * The manifest with the words of the translations
 *
 * @param words a word of `MANIFEST_WORDS` in all languages
 */
export function buildManifest(words: (key: string) => WebComponentText): WebComponentManifest {
    return {
        $schema: 'https://raw.githubusercontent.com/ioBroker/web-components/main/schemas/manifest.json',
        manifestVersion: 1,
        tag: TAG,
        name: words('custom_samsung_wc_name'),
        description: words('custom_samsung_wc_description'),
        // relative to this file: /adapter/samsung_tizen/samsung.png
        icon: '../samsung.png',
        module: 'samsung-remote.js',
        size: { width: 280, height: 780 },
        settings: {
            type: 'panel',
            items: {
                instance: {
                    type: 'instance',
                    adapter: 'samsung_tizen',
                    label: words('custom_samsung_wc_instance'),
                },
                look: {
                    type: 'select',
                    label: words('custom_samsung_wc_look'),
                    default: 'dark',
                    options: [
                        { value: 'dark', label: words('custom_samsung_wc_look_dark') },
                        { value: 'theme', label: words('custom_samsung_wc_look_theme') },
                    ],
                },
                media: { type: 'checkbox', label: words('custom_samsung_wc_media'), default: true },
                apps: { type: 'checkbox', label: words('custom_samsung_wc_apps'), default: true },
                scenes: { type: 'checkbox', label: words('custom_samsung_wc_scenes'), default: true },
            },
        },
    };
}
