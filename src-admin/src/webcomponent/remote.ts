/**
 * `<iob-samsung-tizen-remote>`: the remote control of the settings tab as an ioBroker web component
 * (`@iobroker/web-components`), for Aura, vis-2, the device manager and every other host.
 *
 * Plain DOM in a shadow root - no React, no MUI - so it runs in every host whatever React it brings. Like
 * the tab it only talks to the instance: `sendTo` with `remote`, `wake`, `apps`, `launchApp`, `scenes` and
 * `runScene`, and it shows `powerOn` and `alive` of the instance.
 *
 * It fills the box of the host and scales with it: every size is a multiple of `--u`, 1/260 of the width
 * of the remote, and `--u` is as large as the box allows for the width and for the height of the content.
 */
import { IobWebComponent, defineWebComponent } from '@iobroker/web-components/element';

import { ICONS, type IconName } from './icons';

/** The words of `ELEMENT_WORDS` by language, put in by the build */
declare const __SAMSUNG_WORDS__: Record<string, Record<string, string>>;
/** The tag of the manifest, put in by the build: a host checks that the module defines it */
declare const __SAMSUNG_TAG__: string;

const ADAPTER = 'samsung_tizen';

/** How long a command may take before the remote reports that the instance does not answer, in ms */
const SEND_TIMEOUT = 8_000;
/** How long an error is shown over the bottom of the remote, in ms */
const ERROR_TIME = 6_000;

/** The values of the settings of the manifest; a checkbox without a value has its default `true` */
type RemoteSettings = {
    instance?: string;
    look?: string;
    media?: boolean;
    apps?: boolean;
    scenes?: boolean;
};

/** An app of the TV as `apps` of the instance reports it */
interface TvApp {
    key: string;
    name: string;
}

/** A scene of the settings as `scenes` of the instance reports it */
interface TvScene {
    id: string;
    name: string;
}

/** Keyboard keys that work while the remote has the focus */
const KEYBOARD: Record<string, string> = {
    ArrowUp: 'KEY_UP',
    ArrowDown: 'KEY_DOWN',
    ArrowLeft: 'KEY_LEFT',
    ArrowRight: 'KEY_RIGHT',
    Enter: 'KEY_ENTER',
    Backspace: 'KEY_RETURN',
    Escape: 'KEY_RETURN',
    Home: 'KEY_HOME',
    '+': 'KEY_VOLUP',
    '-': 'KEY_VOLDOWN',
    m: 'KEY_MUTE',
    ' ': 'KEY_PLAY',
};

/** Brand-like colors of the app buttons - text only, no logos */
const APP_COLORS: Record<string, string> = {
    YOUTUBE: '#ff0000',
    YOUTUBE_MUSIC: '#ff0000',
    NETFLIX: '#e50914',
    DISNEY_PLUS: '#113ccf',
    PRIME_VIDEO: '#00a8e1',
    APPLE_TV: '#000000',
    MAX: '#002be7',
    PARAMOUNT_PLUS: '#0064ff',
    DAZN: '#0c161c',
    JOYN: '#e6007e',
    RTL_PLUS: '#000000',
    MAGENTA_TV: '#e20074',
    ARD_MEDIATHEK: '#003480',
    ZDF_MEDIATHEK: '#fa7d19',
    SPOTIFY: '#1db954',
    AMAZON_MUSIC: '#1d9bb3',
    TWITCH: '#9146ff',
    PLEX: '#e5a00d',
    BROWSER: '#5f6368',
};

/**
 * Heights in units of `--u`, to fit the remote into the box of the host without measuring it:
 * padding 2 x 20, power row 52, status 16, menu row 52, d-pad 180, back row 52, rockers 118, 5 gaps of 14
 */
const CORE_HEIGHT = 580;
/** The gap between two parts of the remote */
const GAP = 14;
/** The row of media keys */
const MEDIA_HEIGHT = 40;
/** A row of app or scene buttons and the gap between two of them */
const ROW = 34;
const ROW_GAP = 8;

const STYLE = `
:host {
    display: block;
    width: 100%;
    height: 100%;
}
.frame {
    position: relative;
    width: 100%;
    height: 100%;
    container-type: size;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
}
.remote {
    --u: min(calc(100cqw / 260), calc(100cqh / var(--height)));
    --body: linear-gradient(180deg, #2b2f36 0%, #1c1f24 100%);
    --key: #3a3f47;
    --key-hover: #4a505a;
    --key-active: #5b626e;
    --text: #e8eaed;
    --dim: #9aa0a6;
    --power: #c62828;
    --power-hover: #e53935;
    --power-text: #ffffff;
    --ring: #30343b;
    --ok: #454b54;
    --ok-text: #e8eaed;
    --border: transparent;
    --on: #34a853;
    --off: #ea4335;
    box-sizing: border-box;
    width: calc(var(--u) * 260);
    height: calc(var(--u) * var(--height));
    padding: calc(var(--u) * 20) calc(var(--u) * 22);
    border-radius: calc(var(--u) * 44);
    border: 1px solid var(--border);
    background: var(--body);
    box-shadow: 0 calc(var(--u) * 10) calc(var(--u) * 30) rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.06);
    color: var(--text);
    font-size: calc(var(--u) * 12);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: calc(var(--u) * ${GAP});
    outline: none;
    user-select: none;
    -webkit-user-select: none;
}
.remote:focus-visible {
    box-shadow: 0 0 0 2px var(--iob-primary, #1976d2);
}
.remote.theme {
    --body: var(--iob-paper);
    --key: color-mix(in srgb, var(--iob-text) 12%, var(--iob-paper));
    --key-hover: color-mix(in srgb, var(--iob-text) 18%, var(--iob-paper));
    --key-active: color-mix(in srgb, var(--iob-text) 26%, var(--iob-paper));
    --text: var(--iob-text);
    --dim: var(--iob-text-secondary);
    --power: var(--iob-error);
    --power-hover: color-mix(in srgb, var(--iob-error) 85%, #ffffff);
    --ring: color-mix(in srgb, var(--iob-text) 6%, var(--iob-paper));
    --ok: var(--iob-primary);
    --ok-text: var(--iob-primary-contrast);
    --border: var(--iob-divider);
    --on: var(--iob-success);
    --off: var(--iob-error);
    box-shadow: none;
}
.row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}
button {
    position: relative;
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    border: none;
    font: inherit;
    color: inherit;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
}
button:disabled {
    opacity: 0.45;
    cursor: default;
}
.edit button {
    pointer-events: none;
}
.key {
    flex: none;
    width: calc(var(--u) * 52);
    height: calc(var(--u) * 52);
    border-radius: 50%;
    background: var(--key);
    color: var(--text);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 calc(var(--u) * 2) calc(var(--u) * 4) rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08);
    transition: background-color 120ms, transform 80ms;
}
.key:not(:disabled):hover {
    background: var(--key-hover);
}
.key:not(:disabled):active {
    background: var(--key-active);
    transform: scale(0.95);
}
.key svg {
    width: calc(var(--u) * 24);
    height: calc(var(--u) * 24);
    fill: currentColor;
}
.key.power {
    background: var(--power);
    color: var(--power-text);
}
.key.power:not(:disabled):hover {
    background: var(--power-hover);
}
.key.small {
    width: calc(var(--u) * 40);
    height: calc(var(--u) * 40);
}
.key.small svg {
    width: calc(var(--u) * 20);
    height: calc(var(--u) * 20);
}
.status {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: calc(var(--u) * 8);
    height: calc(var(--u) * 16);
    max-width: 100%;
    color: var(--dim);
    white-space: nowrap;
    overflow: hidden;
}
.status span:last-child {
    overflow: hidden;
    text-overflow: ellipsis;
}
.led {
    flex: none;
    width: calc(var(--u) * 8);
    height: calc(var(--u) * 8);
    border-radius: 50%;
    background: #5f6368;
}
.led.on {
    background: var(--on);
    box-shadow: 0 0 calc(var(--u) * 6) var(--on);
}
.led.off {
    background: var(--off);
}
.dpad {
    position: relative;
    flex: none;
    width: calc(var(--u) * 180);
    height: calc(var(--u) * 180);
    border-radius: 50%;
    background: var(--ring);
    box-shadow: inset 0 calc(var(--u) * 2) calc(var(--u) * 6) rgba(0, 0, 0, 0.45), 0 1px 0 rgba(255, 255, 255, 0.05);
}
.dpad .key {
    position: absolute;
    background: transparent;
    box-shadow: none;
}
.dpad .key svg {
    width: calc(var(--u) * 35);
    height: calc(var(--u) * 35);
}
.dpad .up { top: calc(var(--u) * 4); left: calc(var(--u) * 64); }
.dpad .down { bottom: calc(var(--u) * 4); left: calc(var(--u) * 64); }
.dpad .left { left: calc(var(--u) * 4); top: calc(var(--u) * 64); }
.dpad .right { right: calc(var(--u) * 4); top: calc(var(--u) * 64); }
.dpad .ok {
    top: calc(var(--u) * 52);
    left: calc(var(--u) * 52);
    width: calc(var(--u) * 76);
    height: calc(var(--u) * 76);
    background: var(--ok);
    color: var(--ok-text);
    font-weight: bold;
    font-size: calc(var(--u) * 16);
    box-shadow: 0 calc(var(--u) * 2) calc(var(--u) * 4) rgba(0, 0, 0, 0.35);
}
.rockers {
    padding: 0 calc(var(--u) * 20);
    box-sizing: border-box;
}
.rocker {
    display: flex;
    flex-direction: column;
    align-items: center;
    border-radius: calc(var(--u) * 26);
    background: var(--key);
    box-shadow: 0 calc(var(--u) * 2) calc(var(--u) * 4) rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
.rocker .key {
    background: transparent;
    box-shadow: none;
}
.rocker .label {
    height: calc(var(--u) * 14);
    line-height: calc(var(--u) * 14);
    font-size: calc(var(--u) * 11);
    font-weight: bold;
    letter-spacing: calc(var(--u) * 1);
    color: var(--dim);
}
.apps {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: calc(var(--u) * ${ROW_GAP});
    width: 100%;
}
.scenes {
    display: flex;
    flex-direction: column;
    gap: calc(var(--u) * ${ROW_GAP});
    width: 100%;
}
.pill {
    height: calc(var(--u) * ${ROW});
    min-width: 0;
    padding: 0 calc(var(--u) * 8);
    border-radius: calc(var(--u) * 17);
    font-size: calc(var(--u) * 12);
    font-weight: bold;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: filter 120ms, transform 80ms, background-color 120ms;
}
.pill:not(:disabled):active {
    transform: scale(0.96);
}
.app {
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: 0 calc(var(--u) * 2) calc(var(--u) * 4) rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.12);
}
.app:not(:disabled):hover {
    filter: brightness(1.15);
}
.scene, .reload {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: calc(var(--u) * 4);
    background: transparent;
    border: 1px solid var(--dim);
    color: var(--text);
}
.reload {
    grid-column: 1 / span 2;
    border-style: dashed;
    color: var(--dim);
    font-weight: normal;
}
.scene:not(:disabled):hover, .reload:not(:disabled):hover {
    background: var(--key-hover);
}
.scene svg {
    flex: none;
    width: calc(var(--u) * 16);
    height: calc(var(--u) * 16);
    fill: currentColor;
}
.loading {
    grid-column: 1 / span 2;
    height: calc(var(--u) * ${ROW});
    display: flex;
    align-items: center;
    justify-content: center;
}
.busy svg, .busy .text {
    visibility: hidden;
}
.busy::after, .loading::after {
    content: '';
    position: absolute;
    inset: 0;
    margin: auto;
    width: calc(var(--u) * 18);
    height: calc(var(--u) * 18);
    box-sizing: border-box;
    border: calc(var(--u) * 2) solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
}
.loading {
    position: relative;
    color: var(--dim);
}
@keyframes spin {
    to { transform: rotate(360deg); }
}
.error {
    position: absolute;
    left: 8px;
    right: 8px;
    bottom: 8px;
    padding: 6px 10px;
    border-radius: 6px;
    background: var(--iob-error, #d32f2f);
    color: #ffffff;
    font-size: 13px;
    text-align: center;
    pointer-events: none;
}
.error:empty {
    display: none;
}
`;

/** `samsung_tizen.0` from the value of an `instance` setting: `samsung_tizen.0`, `system.adapter.samsung_tizen.0` or `0` */
function instanceOf(value: unknown): string {
    const text = typeof value === 'string' ? value.trim() : typeof value === 'number' ? String(value) : '';
    if (!text) {
        return `${ADAPTER}.0`;
    }
    if (/^\d+$/.test(text)) {
        return `${ADAPTER}.${text}`;
    }
    return text.replace(/^system\.adapter\./, '');
}

function escapeHtml(text: string): string {
    return text.replace(/[&<>"']/g, char => `&#${char.charCodeAt(0)};`);
}

function svg(icon: IconName): string {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[icon]}"/></svg>`;
}

/** What a button sends, from its `data-*` attributes */
type Command =
    | { name: string; command: 'remote'; data: { key: string } }
    | { name: string; command: 'wake'; data: Record<string, never> }
    | { name: string; command: 'launchApp'; data: { app: string } }
    | { name: string; command: 'runScene'; data: { scene: string } };

class SamsungRemote extends IobWebComponent<RemoteSettings> {
    readonly #root: ShadowRoot;
    /** The settings the skeleton was built for */
    #layout = '';
    /** Name of the button whose command is running */
    #busy: string | null = null;
    #error = '';
    #errorTimer: ReturnType<typeof setTimeout> | undefined;
    /** Apps installed on the TV, `null` while asking */
    #apps: TvApp[] | null = null;
    #scenes: TvScene[] = [];
    /** The instance whose apps and scenes were asked for */
    #listsFor = '';
    /** What the apps and scenes were drawn for */
    #listsDrawn = '';

    constructor() {
        super();
        this.#root = this.attachShadow({ mode: 'open' });
        this.#root.addEventListener('click', this.#onClick);
        this.#root.addEventListener('keydown', this.#onKeyDown as EventListener);
    }

    get #instance(): string {
        return instanceOf(this.settings.instance);
    }

    /** `false` only if the instance is known to be stopped */
    get #alive(): boolean {
        return this.states[`system.adapter.${this.#instance}.alive`]?.val !== false;
    }

    protected getStateIds(settings: RemoteSettings): string[] {
        const instance = instanceOf(settings.instance);
        return [`${instance}.powerOn`, `system.adapter.${instance}.alive`];
    }

    #word(key: string): string {
        return __SAMSUNG_WORDS__[this.systemLang]?.[key] || __SAMSUNG_WORDS__.en[key] || key;
    }

    protected render(): void {
        const settings = this.settings;
        const layout = JSON.stringify([
            settings.look === 'theme',
            settings.media !== false,
            settings.apps !== false,
            settings.scenes !== false,
            this.systemLang,
        ]);
        if (layout !== this.#layout) {
            this.#layout = layout;
            this.#listsDrawn = '';
            this.#build();
        }

        // the apps and scenes of the instance, once it runs - again after it was stopped
        if (!this.#alive) {
            this.#listsFor = '';
        } else if (this.socket && this.#listsFor !== this.#instance) {
            void this.#loadLists(false);
        }

        const remote = this.#root.querySelector<HTMLElement>('.remote');
        if (!remote) {
            return;
        }
        remote.classList.toggle('edit', this.editMode);
        this.#drawLists();
        remote.style.setProperty('--height', String(this.#height()));

        const alive = this.#alive;
        const disabled = !this.socket || !alive;
        for (const button of this.#root.querySelectorAll<HTMLButtonElement>('button[data-name]')) {
            const busy = this.#busy === button.dataset.name;
            button.classList.toggle('busy', busy);
            button.disabled = disabled || (!!this.#busy && !busy);
        }

        // the LED
        const powerOn = this.states[`${this.#instance}.powerOn`]?.val;
        const led = this.#root.querySelector('.led');
        led?.classList.toggle('on', alive && powerOn === true);
        led?.classList.toggle('off', alive && powerOn === false);
        const status = this.#root.querySelector('.status-text');
        if (status) {
            status.textContent = !alive
                ? this.#word('custom_samsung_not_alive')
                : powerOn === true
                  ? this.#word('custom_samsung_state_on')
                  : powerOn === false
                    ? this.#word('custom_samsung_state_off')
                    : this.#word('custom_samsung_state_unknown');
            status.setAttribute('title', status.textContent);
        }

        const error = this.#root.querySelector('.error');
        if (error) {
            error.textContent = this.#error;
        }
    }

    /** The height of the content in units of `--u`, so that `--u` can fit it into the box */
    #height(): number {
        let height = CORE_HEIGHT;
        if (this.settings.media !== false) {
            height += GAP + MEDIA_HEIGHT;
        }
        if (this.settings.apps !== false) {
            const rows = this.#apps?.length ? Math.ceil(this.#apps.length / 2) : 1;
            height += GAP + rows * ROW + (rows - 1) * ROW_GAP;
        }
        if (this.settings.scenes !== false && this.#scenes.length) {
            height += GAP + this.#scenes.length * ROW + (this.#scenes.length - 1) * ROW_GAP;
        }
        return height;
    }

    /** The parts that do not change with the states */
    #build(): void {
        const key = (name: string, icon: IconName, title: string, cls = ''): string => {
            const label = escapeHtml(this.#word(title));
            return `<button class="key ${cls}" data-name="${name}" data-key="${name}" title="${label}" aria-label="${label}">${svg(icon)}</button>`;
        };
        const rocker = (up: string, down: string, label: string, upTitle: string, downTitle: string): string =>
            `<div class="rocker">${key(up, up === 'KEY_VOLUP' ? 'add' : 'up', upTitle)}<span class="label">${label}</span>${key(down, down === 'KEY_VOLDOWN' ? 'remove' : 'down', downTitle)}</div>`;
        const wake = escapeHtml(this.#word('custom_samsung_wake'));
        const settings = this.settings;

        this.#root.innerHTML = `<style>${STYLE}</style>
<div class="frame">
    <div class="remote ${settings.look === 'theme' ? 'theme' : 'dark'}" tabindex="0">
        <div class="row">
            ${key('KEY_POWER', 'power', 'custom_samsung_power', 'power')}
            <button class="key" data-name="wake" data-wake="1" title="${wake}" aria-label="${wake}">${svg('wake')}</button>
            ${key('KEY_SOURCE', 'source', 'custom_samsung_source')}
        </div>
        <div class="status" role="status"><span class="led"></span><span class="status-text"></span></div>
        <div class="row">
            ${key('KEY_MENU', 'menu', 'custom_samsung_menu')}
            ${key('KEY_INFO', 'info', 'custom_samsung_info')}
        </div>
        <div class="dpad">
            ${key('KEY_UP', 'up', 'custom_samsung_up', 'up')}
            ${key('KEY_DOWN', 'down', 'custom_samsung_down', 'down')}
            ${key('KEY_LEFT', 'left', 'custom_samsung_left', 'left')}
            ${key('KEY_RIGHT', 'right', 'custom_samsung_right', 'right')}
            <button class="key ok" data-name="KEY_ENTER" data-key="KEY_ENTER" title="OK" aria-label="OK"><span class="text">OK</span></button>
        </div>
        <div class="row">
            ${key('KEY_RETURN', 'back', 'custom_samsung_back')}
            ${key('KEY_HOME', 'home', 'custom_samsung_home')}
            ${key('KEY_MUTE', 'mute', 'custom_samsung_mute')}
        </div>
        <div class="row rockers">
            ${rocker('KEY_VOLUP', 'KEY_VOLDOWN', 'VOL', 'custom_samsung_volume_up', 'custom_samsung_volume_down')}
            ${rocker('KEY_CHUP', 'KEY_CHDOWN', 'CH', 'custom_samsung_channel_up', 'custom_samsung_channel_down')}
        </div>
        ${
            settings.media !== false
                ? `<div class="row">
            ${key('KEY_REWIND', 'rewind', 'custom_samsung_rewind', 'small')}
            ${key('KEY_PLAY', 'play', 'custom_samsung_play', 'small')}
            ${key('KEY_PAUSE', 'pause', 'custom_samsung_pause', 'small')}
            ${key('KEY_STOP', 'stop', 'custom_samsung_stop', 'small')}
            ${key('KEY_FF', 'forward', 'custom_samsung_forward', 'small')}
        </div>`
                : ''
        }
        ${settings.apps !== false ? '<div class="apps"></div>' : ''}
        ${settings.scenes !== false ? '<div class="scenes"></div>' : ''}
    </div>
    <div class="error" role="alert"></div>
</div>`;
    }

    /** The app and scene buttons, drawn again only when the lists change */
    #drawLists(): void {
        const drawn = JSON.stringify([this.#apps, this.#scenes]);
        if (drawn === this.#listsDrawn) {
            return;
        }
        this.#listsDrawn = drawn;

        const apps = this.#root.querySelector('.apps');
        if (apps) {
            if (this.#apps === null) {
                apps.innerHTML = '<div class="loading"></div>';
            } else if (!this.#apps.length) {
                apps.innerHTML = `<button class="pill reload" data-name="reload" data-reload="1"><span class="text">${escapeHtml(this.#word('custom_samsung_apps_reload'))}</span></button>`;
            } else {
                apps.innerHTML = this.#apps
                    .map(app => {
                        const name = escapeHtml(app.name);
                        const color = APP_COLORS[app.key] ?? 'var(--key)';
                        return `<button class="pill app" style="background:${color}" data-name="app:${escapeHtml(app.key)}" data-app="${escapeHtml(app.key)}" title="${name}" aria-label="${name}"><span class="text">${name}</span></button>`;
                    })
                    .join('');
            }
        }

        const scenes = this.#root.querySelector<HTMLElement>('.scenes');
        if (scenes) {
            scenes.style.display = this.#scenes.length ? '' : 'none';
            scenes.innerHTML = this.#scenes
                .map(scene => {
                    const name = escapeHtml(scene.name);
                    return `<button class="pill scene" data-name="scene:${escapeHtml(scene.id)}" data-scene="${escapeHtml(scene.id)}" title="${name}" aria-label="${name}">${svg('play')}<span class="text">${name}</span></button>`;
                })
                .join('');
        }
    }

    /** Ask the instance for the apps of the TV and the scenes of its settings */
    async #loadLists(refresh: boolean): Promise<void> {
        const socket = this.socket;
        const instance = this.#instance;
        if (!socket) {
            return;
        }
        this.#listsFor = instance;
        this.#apps = null;
        this.render();

        const ask = async <T>(command: string, data: Record<string, unknown>, field: string): Promise<T[]> => {
            try {
                const response = (await this.#withTimeout(socket.sendTo(instance, command, data))) as Record<
                    string,
                    unknown
                > | null;
                const list = response?.[field];
                return Array.isArray(list) ? (list as T[]) : [];
            } catch {
                return [];
            }
        };
        const [apps, scenes] = await Promise.all([
            ask<TvApp>('apps', { refresh }, 'apps'),
            ask<TvScene>('scenes', {}, 'scenes'),
        ]);
        // the settings may have named another instance meanwhile
        if (instance === this.#instance) {
            this.#apps = apps;
            this.#scenes = scenes;
            this.render();
        }
    }

    /** The answer of the instance, or `{ error }` if it does not answer in time */
    async #withTimeout<T>(request: Promise<T>): Promise<T | { error: string }> {
        let timer: ReturnType<typeof setTimeout> | undefined;
        try {
            return await Promise.race([
                request,
                new Promise<{ error: string }>(resolve => {
                    timer = setTimeout(() => resolve({ error: 'custom_samsung_no_answer' }), SEND_TIMEOUT);
                }),
            ]);
        } finally {
            clearTimeout(timer);
        }
    }

    async #send(command: Command): Promise<void> {
        const socket = this.socket;
        if (!socket || this.editMode || this.#busy || !this.#alive) {
            return;
        }
        this.#busy = command.name;
        this.#error = '';
        clearTimeout(this.#errorTimer);
        this.render();

        let error = '';
        try {
            const response = (await this.#withTimeout(
                socket.sendTo(this.#instance, command.command, command.data),
            )) as { error?: string } | null;
            error = response?.error ? this.#word(response.error) : '';
        } catch (e) {
            error = e instanceof Error ? e.message : String(e);
        }

        this.#busy = null;
        this.#error = error;
        if (error) {
            this.#errorTimer = setTimeout(() => {
                this.#error = '';
                this.render();
            }, ERROR_TIME);
        }
        this.render();
    }

    #onClick = (event: Event): void => {
        if (this.editMode) {
            return;
        }
        const button = (event.target as Element | null)?.closest<HTMLButtonElement>('button[data-name]');
        if (!button || button.disabled) {
            return;
        }
        const { name = '', key, wake, app, scene, reload } = button.dataset;
        if (reload) {
            void this.#loadLists(true);
        } else if (key) {
            void this.#send({ name, command: 'remote', data: { key } });
        } else if (wake) {
            void this.#send({ name, command: 'wake', data: {} });
        } else if (app) {
            void this.#send({ name, command: 'launchApp', data: { app } });
        } else if (scene) {
            void this.#send({ name, command: 'runScene', data: { scene } });
        }
    };

    #onKeyDown = (event: KeyboardEvent): void => {
        const key = KEYBOARD[event.key];
        if (!key || this.editMode || event.altKey || event.ctrlKey || event.metaKey) {
            return;
        }
        // Enter and space on a focused button click it already
        if ((event.key === 'Enter' || event.key === ' ') && event.composedPath()[0] instanceof HTMLButtonElement) {
            return;
        }
        event.preventDefault();
        void this.#send({ name: key, command: 'remote', data: { key } });
    };
}

defineWebComponent(__SAMSUNG_TAG__, SamsungRemote);
