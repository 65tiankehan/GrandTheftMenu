// Every outside address the website links to, in one place.
export const REPO = 'APOTHEKKER/GrandTheftMenu'
export const REPO_URL = `https://github.com/${REPO}`
export const RELEASES_URL = `${REPO_URL}/releases`
export const LATEST_URL = `${REPO_URL}/releases/latest`
export const ISSUES_URL = `${REPO_URL}/issues`
// The contact form falls back to copy/GitHub while this is empty; set a mailbox to send by mail.
export const CONTACT_EMAIL = ''
export const PC = { version: '1.0.2.1', installer: 'GTM_PC_Installer.bat', runners: 'LarpCity, Vodka, larp-amd, Gimzzy, MiniXS, vodka-rdna' }
export const DOCS = {
  pc: `${REPO_URL}/blob/main/docs/PC.md`,
  installation: `${REPO_URL}/blob/main/docs/INSTALLATION.md`,
  features: `${REPO_URL}/blob/main/docs/FEATURES.md`,
  changelog: `${REPO_URL}/blob/main/CHANGELOG.md`,
  credits: `${REPO_URL}/blob/main/CREDITS.md`,
  vicetunerPatch: `${REPO_URL}/tree/main/vicetuner-patch`,
}
export const VICETUNER_URL = 'https://github.com/HSgod/ViceTuner'
export const GAME = { versions: ['01.002.001', '01.003.001'], titleId: 'PPSA38500' }
export const GAME_LABEL = GAME.versions.join(' / ')
export const ELF_PORT = 9021
export const VICETUNER_PORT = 6160
export const MENU_BUTTONS = ['L3', 'R3', 'L1', 'R1']
