const { execSync } = require('node:child_process');
const { deleteFoldersRecursive, buildReact, copyFiles, npmInstall } = require('@iobroker/build-tools');

function buildAdmin() {
    return buildReact(`${__dirname}/src-admin/`, { rootDir: `${__dirname}/src-admin/`, vite: true });
}

function cleanAdmin() {
    deleteFoldersRecursive(`${__dirname}/admin/custom`);
    deleteFoldersRecursive(`${__dirname}/admin/webcomponents`);
    deleteFoldersRecursive(`${__dirname}/src-admin/build`);
}

// The web component <iob-samsung-tizen-remote> (src-admin/src/webcomponent): written straight into
// admin/webcomponents/, then its short form into `common.webComponents` of io-package.json
function buildWebComponent() {
    execSync('npx vite build -c vite.webcomponent.config.mts', { cwd: `${__dirname}/src-admin`, stdio: 'inherit' });
    execSync(`node src-admin/node_modules/@iobroker/web-components/build/bin.js sync-io-package .`, {
        cwd: __dirname,
        stdio: 'inherit',
    });
}

// `mf-manifest.json` is copied on purpose: admin fetches it next to the remote entry to decide
// from the shared modules which GUI API generation this component was built against.
function copyAllAdminFiles() {
    copyFiles(['src-admin/build/**/*', '!src-admin/build/index.html'], 'admin/custom/');
    copyFiles(['src-admin/src/i18n/*.json'], 'admin/custom/i18n');
}

if (process.argv.includes('--admin-0-clean')) {
    cleanAdmin();
} else if (process.argv.includes('--admin-1-npm')) {
    npmInstall(`${__dirname}/src-admin/`).catch(e => console.error(e));
} else if (process.argv.includes('--admin-2-compile')) {
    buildAdmin().catch(e => console.error(e));
} else if (process.argv.includes('--admin-3-copy')) {
    copyAllAdminFiles();
} else if (process.argv.includes('--webcomponent')) {
    buildWebComponent();
} else {
    cleanAdmin();
    npmInstall(`${__dirname}/src-admin/`)
        .then(() => buildAdmin())
        .then(() => copyAllAdminFiles())
        .then(() => buildWebComponent())
        .catch(e => console.error(e));
}
