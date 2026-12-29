/*
   Garlic handbook: credits
   Created and written by @mvknd (https://x.com/mvknd)
   Special thanks to @NBA7 and @yesch for their valuable help and checking
   Full list: CREDITS.md
*/
// All handbook content lives here. To change a text, edit it here and nowhere else.
// Inline markup: **bold**, `code`, [[guide-id]] or [[guide-id|label]] for a guide, [label](https://…) for a website.
// Problems: q = title, a = answer (text, or a list of steps), k = how users describe it (used by the search), st = where it happens.

const SITE = {
  name: 'garlic handbook',
  notice: 'Community handbook by [@mvknd](https://x.com/mvknd), with help from @NBA7 and @yesch. Hosted by GarlicSaves.',
  version: 'Based on GarlicTransfer 0.4.35, as of 29 December 2026.',
  issues: 'https://github.com/earthonion/GarlicTransfer/issues',
  discord: 'https://discord.gg/WAjsqN5FUb',
  lookup: 'https://garlicsaves.com/tools/error-lookup',
  sony: 'https://www.playstation.com/en-us/support/error-codes/'
};

const STAGES = {
  setup: 'Setting up or finding the PS5',
  download: 'Copying from PS5 to PC',
  website: 'On garlicsaves.com',
  edit: 'Editing a save',
  upload: 'Sending to the PS5',
  game: 'In the game, after the transfer',
  queue: 'Waiting for a job or the queue'
};

const GROUPS = [
  { id: 'help', t: 'Fix a problem', d: 'Something failed, or the save is not where it should be.' },
  { id: 'app', t: 'GarlicTransfer app', d: 'Move saves between the PS5 and your PC.' },
  { id: 'web', t: 'GarlicSaves website', d: 'Decrypt, encrypt and re-sign saves.' },
  { id: 'edit', t: 'Edit a save', d: 'Change values once the save is decrypted.' },
  { id: 'look', t: 'Look something up', d: 'IDs, codes, metadata and developer references.' },
  { id: 'more', t: 'Background', d: 'Terms, other programs, rules and sources.' }
];

const GOALS = [
  { id: 'goal-setup', t: 'Set up GarlicTransfer', d: 'Once, before the first transfer', path: ['setup-app', 'locate-ps5'] },
  { id: 'goal-account', t: 'Move a save to another account', d: 'Download it, re-sign it, send it back', path: ['ps5-to-pc', 'resign', 'pc-to-ps5'] },
  { id: 'goal-edit', t: 'Edit a save', d: 'Money, items, levels and so on', path: ['ps5-to-pc', 'decrypt', 'unreal-editor', 'encrypt', 'pc-to-ps5'] },
  { id: 'goal-region', t: 'Change the region of a save', d: 'The save is from another edition of the game', path: ['region'] },
  { id: 'goal-guided', t: 'Install a finished save with guidance', d: 'The app backs up, prepares and uploads', path: ['guided-save'] }
];

const GUIDES = [
/* Fix a problem */
{ id: 'save-missing', g: 'help', t: 'The save does not appear in the game', s: 'Save is missing in the game',
  intro: 'The upload finished, but the game shows no save or the old one. Check these points in this order.',
  k: ['save missing in game after upload', 'uploaded save but game shows no save', 'game shows old save', 'transfer worked but nothing changed in game', 'save not showing up in game'],
  stepsTitle: 'Checklist',
  steps: [
    '**Old save deleted?** The PS5 skips a save that already exists. Back up the old one, delete it under **Settings → Storage → Saved Data** and upload again.',
    '**Same Title ID?** Compare the ID of the save with the installed game, digit by digit: [[title-id]]. If it differs, see [[region]].',
    '**Correct account?** The save must be re-signed for the user who starts the game: [[resign]].',
    '**Byte order correct?** Compare the account ID with a save that this user created. If it is reversed, use **Swap Endian** in the [Dashboard](https://garlicsaves.com/dashboard).',
    '**Correct user?** Check **Upload to user** in [[pc-to-ps5]].',
    '**Encrypted file?** Upload the `sdimg_` file or the PS4 pair, never the decrypted folder.',
    '**PS4 file complete?** The save and its `.bin` file must come from the same export.',
    '**Correct game version?** A PS4 save (CUSA) needs the PS4 version. A PS5 version can only use it if the game itself offers an import.'
  ],
  extra: [{ h: 'If all of this is correct', list: [
    'Close the game completely, restart the PS5 and start the game again.',
    'Test the unchanged original save. If it works, the error is in your edited file.',
    'Undo all edits and change only one value at a time.',
    'Look up the code on the PS5: [[error-codes]].'] }],
  warn: '**Keep the backup** until the game has loaded the new save and saved again.',
  probs: [
    { q: 'The upload succeeded, but the save is missing in the game', st: 'game', top: 1,
      a: ['Back up the old save, delete it on the PS5 under **Settings → Storage → Saved Data** and upload again. The PS5 skips a save that already exists.',
          'Compare the Title ID of the save with the installed game, digit by digit: [[title-id]]. If it differs, see [[region]].',
          'Make sure the save was re-signed for the user who starts the game: [[resign]].',
          'Check that the right user was chosen under **Upload to user**.',
          'Still missing? Go through the full checklist in [[save-missing]].'],
      k: ['uploaded save not showing in game', 'save missing in game after upload', 'upload succeeded but save missing', 'game starts new game no save found', 'game shows old save instead of new one', 'transfer finished but nothing in game', 'save doesnt appear in the game', 'uploaded but game cant see it', 'my old progress is still there after upload', 'i did everything but save isnt in game'] },
    { q: 'The game still shows my old save', st: 'game',
      a: ['The PS5 skips a save that already exists. Back up the old one first.', 'Delete it on the PS5 under **Settings → Storage → Saved Data**.', 'Upload the new save again: [[pc-to-ps5]].'],
      k: ['game loads old save', 'still old save old progress', 'save did not replace overwrite', 'nothing changed same save as before'] },
    { q: 'I uploaded a decrypted folder', st: 'upload',
      a: 'The PS5 only accepts encrypted saves. Turn the folder back into a save with [[encrypt]], then upload the `sdimg_` file (PS5) or the save and its `.bin` file (PS4).',
      k: ['uploaded decrypted folder', 'uploaded the decrypted folder by accident', 'can i upload decrypted files'] }
  ], go: ['resign', 'region', 'title-id', 'error-codes', 'pc-to-ps5'] },

{ id: 'error-codes', g: 'help', t: 'Error codes', s: 'Error codes', url: 'https://garlicsaves.com/tools/error-lookup', auth: 0,
  intro: 'Type a code exactly as the PS4 or PS5 shows it. The search covers 27,068 codes: 14,875 for PS4 and 12,193 for PS5.',
  k: ['look up error code', 'what does error code mean', 'ps5 shows an error code', 'ce code list'],
  custom: 'codes',
  extra: [{ h: 'Using the lookup on garlicsaves.com', steps: [
    'Choose **All**, **PS4** or **PS5**.',
    'Enter the code exactly as shown, for example `CE-107113-3`. Hex values (`0x809F000F`), `SCE_` names and English keywords also work.',
    'Read **Symbol / Description**. PS5 codes often show only the technical name.',
    'No results: also search for the code on the [official PlayStation support site](https://www.playstation.com/en-us/support/error-codes/).'] }],
  probs: [], go: ['resign', 'region', 'locate-ps5'] },

{ id: 'queue', g: 'help', t: 'Free queue and priority', s: 'Queue is slow or closed',
  intro: 'Every job and every transfer needs a console that does the processing. That is why it can take a while or be temporarily unavailable.',
  k: ['free queue closed', 'queue full 500 jobs', 'priority price cost', 'how many jobs per day', 'job waits long time', 'volunteer consoles'],
  tables: [{ h: 'Your three options', c: ['Option', 'What you get', 'Limits'], r: [
    ['Free queue', 'Processing by volunteers’ consoles', 'Transfers: 15 pairing requests (PPR) per 12 hours. Save jobs: the queue holds up to 500 waiting jobs across all users and closes temporarily when full.'],
    ['Priority', 'Processing by GarlicSaves itself, even when the free queue is closed', '15 jobs per minute, including PPR, and 2 active save jobs at once. Paid.'],
    ['Your own jailbroken PS5', 'Processing on your home network: [[jailbroken-ps5]]', 'Needs suitable firmware']] }],
  stepsTitle: 'Check the status',
  steps: [
    'In GarlicTransfer, click the **GarlicSaves** badge at the bottom of the sidebar. It shows waiting jobs and online consoles.',
    'Or open [garlicsaves.com/stats](https://garlicsaves.com/stats) without signing in.',
    'If the free queue is closed, wait. The app tells you when it opens again.'],
  extra: [
    { h: 'Priority prices', c: ['Pass', 'Price', 'Renewal'], r: [
      ['24 hours, up to 100 jobs', '$3', 'none'], ['30 days', '$5', 'monthly or one-time'], ['65 days', '$10', 'none'], ['120 days', '$15', 'none'], ['365 days', '$39.99', 'none']],
      note: 'If you have a $5 one-time pass with more than 32 minutes left, open [Account](https://garlicsaves.com/account) to switch to monthly Priority for $0 today and unlock 25 GB of cloud backups. The first $5 renewal is due when the pass expires, then $5 monthly until canceled. The monthly, 120-day and 365-day plans include 25 GB of cloud backups; the one-time $5 pass does not. As of 29 December 2026. Check the [current price](https://garlicsaves.com/plans/priority) before you buy.' },
    { h: 'What still works when the queue is closed', list: ['Editing and exporting saves that are already decrypted', '[[local-files]], [[history]] and all public lookup tools'] }],
  tip: 'Free pairing requests (PPR) have a separate limit over a rolling 12-hour period: 15 ppr_derive per 12 hours. Open [Account](https://garlicsaves.com/account) to see your allowance and when the next request becomes available. If the limit is used up, the app shows the message from GarlicSaves.',
  probs: [
    { q: 'The free queue is closed', st: 'queue', top: 1,
      a: ['Check the status: click the **GarlicSaves** badge at the bottom of the app’s sidebar, or open [garlicsaves.com/stats](https://garlicsaves.com/stats).', 'Wait. The queue closes temporarily when 500 jobs are waiting, and the app tells you when it opens again.', 'If you can’t wait, Priority works while the free queue is closed, and so does [[jailbroken-ps5|your own jailbroken PS5]].'],
      k: ['free queue is closed', 'queue full', 'service unavailable no workers online', 'garlicsaves down offline', 'cannot start job queue closed', 'no volunteers online'] },
    { q: 'My job waits a long time', st: 'queue', top: 1,
      a: 'Free jobs run on volunteers’ consoles, so waiting is normal when many people are using them. See how many jobs are waiting at [garlicsaves.com/stats](https://garlicsaves.com/stats). For faster processing, see [[queue|Priority and your own PS5]].',
      k: ['job stuck queued', 'job pending waiting forever', 'resign taking too long', 'decrypt stuck at queued', 'encrypt never finishes', 'status stays queued running', 'how long does it take slow'] },
    { q: 'I reached the free limit', st: 'queue',
      a: 'Free pairing requests (PPR) are limited to 15 per 12 hours. Check [Account](https://garlicsaves.com/account) for the next available time. Each request drops out of the count after 12 hours. The app shows the message from GarlicSaves when the limit is used up. If the free save queue is full, check [service status](https://garlicsaves.com/stats) for reopening. [[queue|Priority]] has a limit of 15 jobs per minute instead, and with [[jailbroken-ps5|your own jailbroken PS5]] the free limit does not apply.',
      k: ['daily limit reached', 'ppr limit reached', 'ppr_derive limit 12 hours', 'free pairing request limit', 'daily limit reached 30 jobs', 'daily limit reached 50 jobs', 'how many free jobs do i get', 'how many free jobs per day', 'too many jobs today', 'how many saves per day', 'limit exceeded'] },
    { q: 'I want to cancel Priority', st: 'queue',
      a: 'In GarlicTransfer, open **Settings** and click **Manage or cancel** next to **Priority Queue**. Otherwise the monthly subscription renews automatically.',
      k: ['cancel priority subscription', 'stop payment renewal', 'unsubscribe premium', 'manage subscription'] },
    { q: 'What does Priority cost?', st: 'queue',
      a: 'From $3 for 24 hours (up to 100 jobs) to $39.99 for 365 days; 30 days cost $5. These prices are from 29 December 2026, so check the [current price](https://garlicsaves.com/plans/priority) before you buy.',
      k: ['priority price cost', 'how much is premium', 'is garlicsaves free', 'pay to skip the queue faster'] }
  ], go: ['title-id', 'error-codes', 'jailbroken-ps5'] },

/* GarlicTransfer app */
{ id: 'setup-app', g: 'app', t: 'Set up the app', s: 'Set up the app',
  intro: 'You need to do this setup once before transferring saves. In the app, this section is called **Settings**.',
  k: ['set up garlictransfer', 'install garlictransfer download app', 'authorize this installation', 'first time setup getting started', 'where to download garlic transfer'],
  need: ['GarlicSaves account', 'GarlicTransfer from the [official download page](https://github.com/earthonion/GarlicTransfer/releases/latest)'],
  steps: ['Open **Settings → Oracle** and leave **Use remote oracle** on.', 'Click **Authorize this installation**.', 'Sign in through your browser and check that the code matches the one in the app.', 'Approve the request and return to the app.', 'Click **Save settings**.', 'Pair the PS5: [[locate-ps5]].'],
  tables: [{ h: 'Important settings', c: ['Setting', 'Meaning'], r: [
    ['Save storage', 'Folder for your saves. If the library is empty after the update to 0.4.32 or later, choose your previous GarlicTransfer folder here. Changing it does not move existing files.'], ['Saved accounts', 'Stores account IDs under names you choose'], ['Pairing waits up to', 'Increase this when the queue is long, 30 minutes at most'], ['Priority Queue', 'Paid priority access: [[queue]]'], ['Privacy and Skin', 'In the left sidebar: [[skins-privacy]]'], ['Language', 'Automatic, English, Simplified Chinese or Portuguese (Brazil)'], ['Proxy address', 'Only needed if your network requires a proxy']] }],
  warn: '**Security:** Never share the `config.ini` file. It can contain your access key.',
  probs: [
    { q: 'The browser does not open for authorization', st: 'setup', a: 'Click **Copy link** and open the address yourself.', k: ['browser does not open authorize', 'authorize installation nothing happens', 'login page doesnt open from app'] },
    { q: 'The authorization code has expired', st: 'setup', a: 'The code is valid for 10 minutes. Start again. If you had to sign in first, open the link again afterwards.', k: ['code expired', 'authorization code invalid', 'authorize link expired', 'code does not match'] },
    { q: 'I changed the storage folder and my saves are gone', st: 'setup', a: 'Changing **Save storage** does not move existing files. Your saves are still in the old folder. On Windows, the usual one is `Documents\\GarlicTransfer`.', k: ['changed save storage folder saves gone', 'where are my saves stored on pc', 'save folder location'] }
  ], go: ['locate-ps5', 'skins-privacy', 'queue'] },

{ id: 'locate-ps5', g: 'app', t: 'Find and pair the PS5', s: 'Find and pair the PS5', classic: 'Console', menu: 'Locate PS5',
  intro: 'This is where you connect GarlicTransfer to your PS5. Complete [[setup-app]] once before you start.',
  k: ['connect ps5 to pc', 'pair ps5', 'find playstation', 'locate ps5', 'ofw jb column which one'],
  need: ['PS5 with the latest system software', 'PC and PS5 on the same home network, without a VPN or guest Wi-Fi', 'No DNS that blocks Sony servers'],
  steps: ['Click **Find PlayStations**.', 'Mark your PS5 in the **OFW** column. This is the console you transfer saves from or to. **JB** is only for a [[jailbroken-ps5|jailbroken helper]].', 'If pairing is required: open **Settings → System → System Software → Data Transfer** on the PS5.', 'Choose **GarlicTransfer Pairing**. “Can’t transfer data” is normal here.', 'Wait in the app until the window closes and **Paired** appears. To forget the pairing later, right-click it.', 'Keep **Remember PS5 pairing** on if you want to save the pairing.'],
  tip: 'GarlicTransfer chooses between IPv6 and IPv4 by itself, so you do not need to change your network adapter. The developer describes pairing through the PS5 menu as experimental.',
  probs: [
    { q: 'The PS5 is not found', st: 'setup', top: 1,
      a: ['Check that the PC and PS5 are on the same home network, without a VPN or guest Wi-Fi.', 'Click **Check network**.', 'Enter the IP address under **Enter IP address manually**. The PS5 shows it in its connection status.', 'Allow the app through the firewall: TCP 1004 and 1005, and UDP 1006. On Windows, **Repair the network** in the Help section can do this.', 'On macOS, allow access to the local network under **System Settings → Privacy & Security**.'],
      k: ['ps5 not found', 'cant find my ps5', 'no console detected', 'app doesnt see my playstation', 'ps5 not showing up in list', 'find playstations finds nothing', 'cannot connect to ps5', 'pc and ps5 wont connect', 'vpn on problem', 'guest wifi'] },
    { q: '“Discover and select a console first”', st: 'setup', a: 'No console is marked. Mark your PS5 in the **OFW** column.', k: ['discover and select a console first', 'no console selected'] },
    { q: 'The firewall blocks the connection', st: 'setup', a: 'Allow TCP 1004 and 1005 and UDP 1006. On Windows, **Repair the network** in the Help section can do this.', k: ['firewall blocks', 'which ports to open', 'windows defender antivirus blocking', 'port 1004 1005 1006 forwarding', 'connection timed out'] },
    { q: 'macOS finds no console', st: 'setup', a: 'In **System Settings**, under **Privacy & Security**, allow access to the local network.', k: ['mac finds nothing', 'macos local network permission', 'macbook doesnt find ps5'] },
    { q: 'Pairing is rejected', st: 'setup', a: ['Delete the saved pairing with **Clear remembered pairings**.', 'Pair the PS5 again. If the app shows `0x11`, the pairing may belong to another user of this PS5.'], k: ['pairing rejected', 'pairing failed', 'cannot pair ps5', 'pairing refused doesnt work', 'pair again'] },
    { q: 'The PS5 says “Can’t transfer data”', st: 'setup', top: 1, a: ['**While pairing** (you chose **GarlicTransfer Pairing**): this message is normal. Wait in the app until **Paired** appears.', '**While uploading**, with code `NW-102264`: the PS5 stopped the transfer. Allow the app through the firewall, turn off any VPN, and re-sign the save for the correct account.', 'Then return the PS5 to the home screen, open **Data Transfer** again and retry.'], k: ['cant transfer data', 'ps5 says cant transfer data', 'cannot transfer data message'] }
  ], go: ['setup-app', 'jailbroken-ps5'] },

{ id: 'ps5-to-pc', g: 'app', t: 'Copy saves from PS5 to PC', s: 'Copy PS5 to PC', classic: 'Download', menu: 'PS5 to PC',
  intro: 'This is how you copy saves from the PS5 to your PC. The originals stay on the console.',
  k: ['download save from ps5', 'copy save from ps5 to usb', 'copy save from ps5 to pc', 'get save off ps5', 'back up my ps5 saves', 'how to backup my saves', 'make a backup of my save', 'export save from console', 'browse console saves'],
  need: ['Paired PS5: [[locate-ps5]]', 'Authorized app: [[setup-app]]'],
  steps: ['Close all games and leave the PS5 on the home screen.', 'Click **Browse Console Saves**. You do not need to open Data Transfer on the PS5 yourself.', 'When prompted, briefly press the PS5 power button until it beeps once. Do not hold it down.', 'Wait for the list to appear and select the saves. The ⓘ symbol means that you already have a copy on your PC.', 'Click **Download selected** and wait until everything is finished.', 'Click **Finish and reboot console**. The PS5 restarts.', 'Copy the files to a second location, such as an external drive.'],
  check: ['The save appears under [[local-files]].', 'PS5: `sdimg_` file present. PS4: save and `.bin` file present.'],
  tip: 'The saves are stored encrypted in the storage folder. You need to [[decrypt]] them before you can edit them.',
  probs: [
    { q: '“Waiting for metadata download” does not finish', st: 'download', top: 1, a: ['Briefly press the PS5 power button until it beeps once. Do not hold it down.', 'If it still waits, check the firewall: allow TCP 1004 and 1005 and UDP 1006.'], k: ['waiting for metadata download', 'stuck on metadata', 'browse console saves stuck loading', 'loading my saves from the ps5 forever', 'save list never loads', 'download from ps5 stuck'] },
    { q: 'The PS5 closes the connection', st: 'download', a: 'Close all games, return the PS5 to the home screen and try again.', k: ['ps5 closes connection', 'connection closed by console while downloading', 'connection lost during download', 'disconnected while browsing saves'] },
    { q: 'A user’s saves are missing from the list', st: 'download', a: 'Set **USER · source saves** to **All users**.', k: ['some saves missing from list', 'other user saves not in list', 'cannot see all saves in browse', 'only one user shown'] },
    { q: 'Downloading fails because the free queue is closed', st: 'download', a: 'The transfer needs keys from GarlicSaves. Wait until the queue opens again, or see your other options in [[queue]].', k: ['cannot download saves queue closed', 'transfer keys unavailable'] },
    { q: 'Is my save deleted from the PS5 when I download it?', st: 'download', a: 'No. The originals stay on the console. The app only copies them to your PC.', k: ['does downloading delete the save from ps5', 'will i lose my save when downloading', 'is it safe to download'] }
  ], go: ['locate-ps5', 'local-files', 'setup-app', 'queue'] },

{ id: 'pc-to-ps5', g: 'app', t: 'Send saves from PC to PS5', s: 'Send PC to PS5', classic: 'Upload', menu: 'PC to PS5',
  intro: 'This is how you put an encrypted save on the PS5.',
  k: ['upload save to ps5', 'put save on ps5', 'put a downloaded save on my ps5', 'send save from pc to ps5', 'install downloaded save on ps5', 'import save to console', 'prepare upload'],
  need: ['Encrypted save for the correct account', 'Installed game with the same Title ID', 'Verified backup of the old save'],
  steps: ['Click **Prepare Upload**.', 'Choose the user under **Upload to user**. If the user is missing, click **Refresh users**.', 'Select the save. Use **Add external save…**, **Add save folder…** or **Add save ZIP…** for external files. For PS4, the `.bin` file from the same folder is added automatically.', 'For external files, enter the Title ID, for example `PPSA12345` (PS5) or `CUSA12345` (PS4).', 'Delete the old save for this game on the PS5 under **Settings → Storage → Saved Data**. Otherwise the console skips the new one.', 'Click **Upload**. With **Send one by one**, one failed save does not stop the others.', 'On the PS5, open **Settings → System → System Software → Data Transfer** and choose **GarlicTransfer**.', 'Follow the prompts on the PS5 and choose **Start transfer**. Select only the saves and leave **Copy Console Settings** unchecked.', 'Do not press the PS5 power button now. The app sends the signal itself.', 'Wait until everything is finished, then start the game.'],
  tip: 'The PC and PS5 must be on the same home network. If the target PS5 is in another household, the app must run on a PC there.',
  probs: [
    { q: 'The save is missing on the PS5 after uploading', st: 'upload', a: 'The old save was still there, so the console skipped the new one. Delete the old one under **Settings → Storage → Saved Data** and upload again.', k: ['save missing on ps5 storage after upload', 'ps5 skipped the save', 'upload done but not in saved data'] },
    { q: 'The upload stops because of “Copy Console Settings”', st: 'upload', a: 'Since version 0.4.33, GarlicTransfer stops the upload when the PS5 asks for console settings. Start a new transfer, select only the saves and leave **Copy Console Settings** unchecked on the PS5.', k: ['copy console settings', 'uncheck copy console settings', 'upload stopped console settings', 'global registry requested', 'upload stops right after start transfer'] },
    { q: 'The PS4 save is not visible', st: 'game', a: 'It belongs to the PS4 version of the game, not automatically to the PS5 version. The PS5 version can only use it if the game itself offers an import.', k: ['ps4 save not showing on ps5 version', 'can i use a ps4 save in the ps5 game', 'convert ps4 save to ps5', 'cusa save on ppsa game'] },
    { q: 'The user is missing under “Upload to user”', st: 'upload', a: 'Click **Refresh users**.', k: ['upload to user empty', 'user missing cannot select user upload', 'no users in list upload'] },
    { q: 'Which Title ID do I enter for an external save?', st: 'upload', a: 'Enter the ID of the installed game: `PPSA` (PS5) or `CUSA` (PS4) and five digits. Find it with [[title-id]].', k: ['what title id to enter for external save', 'asks for title id', 'add external save title id'] },
    { q: 'Do I press the power button while uploading?', st: 'upload', a: 'No. When uploading, the app sends the signal itself. You only press the PS5 power button briefly when **downloading** saves from the PS5.', k: ['press power button during upload', 'when do i press the power button', 'ps5 asks to press power button'] },
    { q: 'The other PS5 is in a different household', st: 'upload', a: 'The PC and PS5 must be on the same home network, so the app must run on a PC there. Re-sign the save for that account first: [[resign]].', k: ['send save to friend ps5 other house', 'send save to friend who lives in another city', 'transfer to ps5 on another network', 'different household remote'] }
  ], go: ['error-codes', 'save-missing'] },

{ id: 'guided-save', g: 'app', t: 'Guided Save', s: 'Guided Save',
  intro: 'Guided Save backs up the old save, prepares the new one and helps with the upload, all on one page. It is a desktop feature, as of version 0.4.35.',
  k: ['guided save', 'easiest way to install a save', 'community save', 'beginner automatic replace save', 'use a downloaded 100% save'],
  need: ['GarlicSaves account (not needed if your own jailbroken PS5 does the work)', 'PS5 on the same network', 'The game must already have a save on the PS5'],
  steps: ['Open **Guided Save** and sign in to GarlicSaves with **Sign in**.', 'Click **Find PS5**, choose the console and use **Pair PS5** if needed.', 'Click **Read games from PS5**. When prompted, briefly press the PS5 power button.', 'Choose the game and user. **Show all games** also lists games without a matching community save.', 'Choose a community save or load your own file with **Import my own save**.', 'Click **Back up & prepare replacement**. The PS5 restarts after the backup.', 'Use **Open original backup** to check that the backup exists.', 'Click **Upload to PS5** and follow the prompts on the console. Leave **Copy Console Settings** unchecked.'],
  check: ['The game loads the new save and can save again.', 'Only then is it safe to delete the backup.'],
  tip: 'The backup is in the storage folder under “Guided Backups”. Save slots that the new save does not contain are carried over from the backup.',
  probs: [
    { q: 'The game is missing from the Guided Save list', st: 'setup', a: 'Click **Show all games**. The game needs a save with a linked PSN account.', k: ['guided save game missing from list', 'my game is not in guided save', 'game not listed read games'] },
    { q: 'The PS5 asks me to delete the save', st: 'upload', a: 'Check the backup first with **Open original backup**, then delete the old save.', k: ['ps5 asks to delete save', 'should i delete the old save', 'is it safe to delete save'] },
    { q: 'The guided upload is stuck', st: 'upload', a: 'Click **Cancel** and start again.', k: ['guided save upload stuck', 'upload stuck hangs', 'upload never finishes', 'upload frozen at 0 percent'] }
  ], go: ['locate-ps5', 'save-missing', 'queue'] },

{ id: 'local-files', g: 'app', t: 'Local files: saves on your PC', s: 'Saves on your PC', classic: 'Library', menu: 'Local files',
  intro: 'This is where you manage all downloaded saves. On Windows, they are normally stored in `Documents\\GarlicTransfer`.',
  k: ['where are my downloaded saves', 'local files library', 'manage saves on pc', 'export save'],
  steps: ['Choose a user or **All users**.', 'Search by name, or arrange by platform, size and date.', 'Click a save and choose the right action from the table. All except the first are under **More ▾**.', 'After editing, click **Save & encrypt**.', 'Use **Upload to PS5** to go straight to [[pc-to-ps5]].'],
  tables: [{ h: 'Actions', c: ['Button', 'Effect'], r: [['Decrypt & edit', 'Opens the save for editing'], ['Export', 'Copies the encrypted file to a folder'], ['Decrypt and export', 'Saves a decrypted version'], ['Replace', 'Replaces the local file after asking for confirmation'], ['Resign', 'Creates a copy for another account. The original is kept.'], ['ReRegion…', 'Changes the Title ID of a PS5 save: [[region]]']] }],
  tip: '**Actions ▾** next to a game applies to all its saves. External files are in the `LocalFolder`.',
  probs: [
    { q: 'A save is missing in Local files', st: 'download', a: 'Choose **All users**, click **Refresh** and check the storage folder in [[setup-app|Settings]].', k: ['downloaded save not in local files', 'library empty', 'saves gone from app', 'cannot find downloaded save on pc'] },
    { q: '“An encrypted save with this name already exists”', st: 'edit', a: 'You can replace it. The app moves the old file to the backup folder.', k: ['an encrypted save with this name already exists', 'file already exists replace'] }
  ], go: ['region', 'pc-to-ps5', 'setup-app'] },

{ id: 'encrypt-decrypt', g: 'app', t: 'Encrypt and decrypt in the app', s: 'Encrypt / decrypt in the app', classic: 0, menu: 'Encrypt / Decrypt',
  intro: 'This section processes individual files in the app, without opening the website. The “Garlic Classic” skin has no menu entry for it. Use **Library** there.',
  k: ['decrypt in the app', 'encrypt your save in garlictransfer', 'without website', 'use remote oracle meaning'],
  need: ['Authorized app or your own jailbroken PS5', 'PS4: save and `.bin` file'],
  steps: ['Click **Decrypt another save…** and choose the encrypted file or ZIP.', 'Change files in the editor or save them with **Export decrypted ZIP**.', 'Choose the target account under **Target account**. **Use current ID** keeps the existing account.', 'Click **Save & encrypt**.'],
  extra: [{ h: 'Encrypt an existing folder', steps: ['Click **Encrypt Your Save** and choose the decrypted folder or ZIP file.', 'Choose the target account.', 'Click **Encrypt now**.'] },
    { h: 'Who processes the file?', c: ['Setting', 'Processing'], r: [['Use remote oracle on', 'GarlicSaves. For free jobs, a volunteer’s console processes your file.'], ['Use remote oracle off', '[[jailbroken-ps5|Your own jailbroken PS5]]']] }],
  tip: '“Use remote oracle” used to be called “Use volunteer workers”.',
  probs: [
    { q: 'The target account is missing in the app', st: 'edit', a: 'Click **Add Account…** and enter the 16 hex characters or the decimal PSN number. If the hex ID has only 15 characters, put a 0 at the front: [[account-id]].', k: ['target account missing', 'add account in app', 'account not in dropdown'] },
    { q: 'Encryption fails in the app', st: 'edit', a: 'Check that `sce_sys/param.sfo` is present in the folder. If not, decrypt the save again with **Include sce_sys folder** turned on.', k: ['encryption fails', 'encrypt error app', 'save and encrypt failed'] },
    { q: 'GarlicSaves is busy', st: 'queue', a: 'The app tries again by itself. If that does not help, try again later or see [[queue]].', k: ['garlicsaves is busy', 'server busy try again', 'slow down try again later'] },
    { q: 'There is no Encrypt / Decrypt entry in the menu', st: 'edit', a: 'You are using the “Garlic Classic” skin. Use **Library** there, or choose another skin in the left sidebar.', k: ['no encrypt decrypt menu entry', 'menu looks different from guide', 'cannot find button in app', 'menu names different', 'i dont see upload in the menu'] }
  ], go: ['jailbroken-ps5'] },

{ id: 'history', g: 'app', t: 'History and bug reports', s: 'History and bug reports',
  intro: 'History shows past downloads and uploads, newest first. It stays on your PC.',
  k: ['transfer history', 'activity log', 'report a bug', 'contact support developer', 'ask for help'],
  steps: ['Open **History**.', 'Choose **Downloads and uploads**, **Downloads** or **Uploads**.', 'At the top, read the number of transfers, amount of data, success rate and number of saves.', 'Check **Most frequent errors** for recurring problems.', 'If there is an error, open the **Activity Log** and read the exact message. Before sharing it, see [[skins-privacy]].'],
  extra: [{ h: 'Ask the developer for help', id: 'bug-report', steps: ['Open **Help** and describe what happened.', 'Click **Export a bug report**. Names, IDs and paths are hidden in it.', 'Still check the file yourself before sharing it.', 'Click **Open a new issue** and attach the report. It opens the [GitHub issue list](https://github.com/earthonion/GarlicTransfer/issues).'] }],
  probs: [
    { q: 'The same error keeps coming back', st: 'upload', a: ['Enter the code under **Help** in the app and click **Explain**, or search for it here.', 'Open the **Activity Log** and read the exact message.', 'If it stays, use **Help → Export a bug report** and open an issue on [GitHub](https://github.com/earthonion/GarlicTransfer/issues).'], k: ['same error again and again', 'error keeps coming back', 'always fails'] },
    { q: 'I want to contact the developer', st: 'setup', a: ['Open **Help** in GarlicTransfer and describe what happened.', 'Click **Export a bug report** and check the file yourself.', 'Click **Open a new issue** and attach the report: [GitHub issues](https://github.com/earthonion/GarlicTransfer/issues).'], k: ['contact support', 'report bug', 'talk to developer', 'discord help', 'where can i get help human'] },
    { q: 'I want to remove the history', st: 'setup', a: 'Click **Clear history**. Your saves are kept.', k: ['clear history', 'delete transfer history', 'does clear history delete saves'] }
  ], go: ['error-codes', 'skins-privacy', 'save-missing'] },

{ id: 'jailbroken-ps5', g: 'app', t: 'Use your own jailbroken PS5', s: 'Use your own jailbroken PS5',
  intro: 'A jailbroken PS5 can replace GarlicSaves: it creates the transfer keys and also decrypts, encrypts and re-signs. This is optional.',
  k: ['use own jailbroken ps5 as helper', 'jb ps5 setup keys', 'elf loader port 9021', 'process saves locally without garlicsaves'],
  need: ['Jailbroken PS5 on the same network as the PC', 'A running ELF loader on port 9021', 'Firmware no higher than **Maximum JB firmware** in Settings (13.60 by default)'],
  steps: ['Open **Settings → Oracle → Set up a jailbroken PS5…**.', 'Enter the IP address of the jailbroken PS5.', 'Click **Test**. The app sends its helper program and checks whether it answers.', 'Click **Use this PS5 for keys**.', 'In [[locate-ps5|Locate PS5]], mark this console in the **JB** column and your normal PS5 in the **OFW** column.', 'To switch back, click **Go back to GarlicSaves** in the same window.'],
  tables: [{ h: 'Ports on the jailbroken PS5', c: ['Port', 'Purpose'], r: [['9021', 'Receives the helper program (ELF loader)'], ['9022', 'Creates transfer keys'], ['9023', 'Decrypts, encrypts and re-signs'], ['9024', 'Stops the helper program']] }],
  tip: 'The app installs nothing permanently on this PS5. Your files stay on your home network, and the free limit (15 PPR per 12 hours) does not apply.',
  probs: [
    { q: '“closed the connection without keys”', st: 'setup', a: 'The helper is not running. Click **Test** again or turn **Use remote oracle** back on.', k: ['closed the connection without keys', 'jailbroken ps5 no keys', 'helper not running'] },
    { q: 'The console cannot be marked as JB', st: 'setup', a: 'Its firmware is higher than **Maximum JB firmware** in Settings.', k: ['cannot mark console as jb', 'jb checkbox disabled', 'maximum jb firmware'] },
    { q: 'A PS4 save fails on my own jailbroken PS5', st: 'edit', a: 'The 96-byte `.bin` file must be next to the save.', k: ['ps4 save fails jailbroken ps5', '96 byte bin file'] },
    { q: 'Do I need a jailbreak?', st: 'setup', a: 'No. Normal transfers work with an unmodified PS5. A jailbroken PS5 is only an optional replacement for GarlicSaves.', k: ['do i need a jailbreak', 'does my ps5 need to be jailbroken', 'works on normal ps5', 'which firmware needed stock console'] }
  ], go: ['locate-ps5', 'setup-app', 'queue'] },

{ id: 'skins-privacy', g: 'app', t: 'Skins, privacy and sharing logs', s: 'Menu names and privacy',
  intro: 'The left sidebar has the settings for appearance and privacy. Both matter when you follow a guide or ask for help.',
  k: ['change skin theme', 'menu names differ', 'share log safely', 'hide my account id in screenshot', 'privacy mode'],
  tables: [{ h: 'Menu names depend on the skin', c: ['Garlic Classic', 'Other skins'], r: [['Console', 'Locate PS5'], ['Download', 'PS5 to PC'], ['Upload', 'PC to PS5'], ['Library', 'Local files'], ['no separate entry', 'Encrypt / Decrypt']], note: 'The other skins are Spicy Garlic, Chill Onion, Onion, Green Onion and Evil Onion. Guided Save, History, Settings and Help have the same name everywhere.' }],
  stepsTitle: 'Before you share a screenshot or log',
  steps: ['Turn on **Privacy** in the left sidebar.', 'Check what is still visible. File names of saves and Windows file dialogs are not hidden.', 'Make these details unreadable: console name, IP addresses, console ID, account ID, user names and your Windows name in paths.', 'For support, use **Help → Export a bug report**. It hides names, IDs and paths: [[history]].'],
  extra: [{ h: 'Add your own skin', steps: ['Click **Open** under Skin. The “Skins” folder opens.', 'Copy a folder with `skin.json` and a PNG image into it.', 'Click **Reload** and choose the skin.'] }],
  warn: '**Never share:** the `config.ini` file, the authorization code or your GarlicSaves password.',
  probs: [], go: ['history'] },

/* GarlicSaves website */
{ id: 'resign', g: 'web', t: 'Re-sign a save for another account', s: 'Re-sign for another account', url: 'https://garlicsaves.com/resign', auth: 1,
  intro: '“Resign” rewrites an encrypted save for another PSN account. GarlicTransfer then moves it to the PS5 over your home network.',
  k: ['resign save', 'move save to another account', 'use someone elses save', 'transfer save to new psn account', 'use friends save on my account', 'change account id of save'],
  need: ['Free GarlicSaves account', 'Account ID of the target account', 'Encrypted save, with the `.bin` file for PS4'],
  steps: ['Create an account at [garlicsaves.com/register](https://garlicsaves.com/register) and sign in. Do not use your PSN password.', 'Find the account ID: copy a PS4 save to a USB drive. The folder name under `PS4/SAVEDATA/` is the account ID. **If it has only 15 characters, put a 0 at the front.** Without a PS4, GarlicTransfer shows the ID of a downloaded save. You can check it here: [[account-id]].', 'In the [Dashboard](https://garlicsaves.com/dashboard), enter a profile name and the account ID, then click **Add Profile**.', 'Open **Resign**, choose the target profile and upload the save. A ZIP file also works.', 'Click **Start Resign** and wait on the job page until the status shows **done**.', 'Click **Download Result** and store the file right away.', 'Transfer it to the PS5 with GarlicTransfer: [[pc-to-ps5]].'],
  check: ['The Title ID exactly matches the game installed on the target PS5.', 'The file is still encrypted. Never put decrypted folders on the PS5.'],
  tip: 'Free pairing requests for transfers (PPR) are limited to 15 per 12 hours. Check [service status](https://garlicsaves.com/stats) for free queue availability. The website needs the 16-character account ID, not the PSN name.',
  probs: [
    { q: '“Account belongs to a different user”', st: 'game', top: 1, a: 'In the [Dashboard](https://garlicsaves.com/dashboard), choose **Swap Endian** for the profile, then re-sign the save again. This swaps the byte order of the ID.', k: ['account belongs to a different user', 'save belongs to another user', 'wrong user owner of save', 'swap endian byte order reversed', 'save is from a different account'] },
    { q: 'How do I find my account ID?', st: 'website', top: 1, a: ['**With a PS4:** copy a PS4 save to a USB drive. The folder name under `PS4/SAVEDATA/` is the account ID.', '**Without a PS4:** download a save with GarlicTransfer ([[ps5-to-pc]]). The app shows the ID of a downloaded save.', 'The website needs the 16-character form (0–9, a–f). **If it has only 15 characters, put a 0 at the front.** It is not your PSN name.', 'Not sure? Paste it into the [[account-id|account ID check]].'], k: ['find my account id', 'lost ps4 how to get account id', 'where is my psn account id', 'what is account id', 'how to get account id ps5', 'get psn id', 'where do i get the 16 digit id'] },
    { q: '“Invalid account ID. Must be 16 hex characters.”', st: 'website', a: 'The website needs the 16-character form made of 0–9 and a–f. **If it has only 15 characters, put a 0 at the front.** Your PSN name and the long decimal number do not work here. The [[account-id|account ID check]] fixes the format for you.', k: ['invalid account id must be 16 hex characters', 'account id not accepted', 'psn name not working as account id', 'account id wrong format decimal'] },
    { q: 'My uploaded file or result has disappeared', st: 'website', a: 'Uploads and results can be deleted after one hour of inactivity. Start the job again and download the result right away.', k: ['file disappeared', 'result file not found', 'download result gone expired', 'job not found', 'result no longer available', 'my download disappeared from the website', 'uploaded file gone from website', 'decrypted save no longer on disk'] },
    { q: '“Please select a profile” or “Invalid profile”', st: 'website', a: 'The job needs a target account. In the [Dashboard](https://garlicsaves.com/dashboard), enter a profile name and the account ID, click **Add Profile**, then choose it on the job page.', k: ['please select a profile', 'invalid profile', 'no profile to choose', 'how to add profile'] },
    { q: 'I can’t sign in to GarlicSaves', st: 'website', a: 'GarlicSaves has its own account. Your PSN login does not work there. Create one at [garlicsaves.com/register](https://garlicsaves.com/register) if you have none. After too many attempts, wait before trying again.', k: ['cannot login sign in garlicsaves', 'invalid username or password', 'forgot my password', 'too many login attempts', 'psn login does not work on website', 'website login with playstation account'] },
    { q: 'Can I be banned for this?', st: 'website', a: 'The operator [warns](https://garlicsaves.com/disclaimer) about data loss and possible account bans, especially with online games. Cheats in online games can lead to bans. Always keep an untouched backup.', k: ['can i get banned', 'ban risk', 'is it safe', 'will sony ban my account', 'is this legal safe'] }
  ], go: ['account-id', 'pc-to-ps5', 'queue'] },

{ id: 'decrypt', g: 'web', t: 'Decrypt a save', s: 'Decrypt a save', url: 'https://garlicsaves.com/decrypt', auth: 1,
  intro: 'Decrypting creates a folder with the actual game files. Only then can you view or edit them.',
  k: ['decrypt save', 'open save file', 'unlock sdimg file', 'extract game files from save', 'how to open sdimg'],
  need: ['PS5: the `sdimg_` file', 'PS4: save and `.bin` file from the same export', 'An untouched copy of the original'],
  steps: ['Open **Decrypt** and drag the files into the box. You can upload several files as a ZIP.', 'Turn on **Include sce_sys folder**. You need this folder later for encrypting.', 'Normally leave **Ignore second-layer checks** off.', 'Click **Start Decrypt** and wait for **done**.', 'Click **Download Result** and extract the ZIP into its own folder.', 'Copy this folder once. Keep one copy unchanged and edit the other.'],
  check: ['The folder contains `sce_sys/param.sfo` and the game files.', 'File names and folder structure stay unchanged while you edit.'],
  tip: 'With a jailbroken PS5, you can also do this on your own network: open Garlic SaveMgr ([[programs]]) in your browser at `http://PS5-IP-address:8082`.',
  probs: [
    { q: '“No .bin files found” or “Missing .bin files”', st: 'website', top: 1, a: 'The matching `.bin` file is missing. A PS4 save is two files with the same name: the save and the `.bin` file. Upload both together, or as one ZIP.', k: ['no bin files found', 'missing bin files', 'encrypted saves need a bin companion file', 'where is the bin file'] },
    { q: '“No save files found. You uploaded only .bin files”', st: 'website', a: 'The other half of the PS4 save is missing. Upload the save with the same name together with its `.bin` file, or both as one ZIP.', k: ['no save files found you uploaded only bin files', 'only bin file'] },
    { q: '“Save file too large”', st: 'website', a: 'The file exceeds the limit. The website’s source code sets 64 MB per file by default.', k: ['save file too large', 'the uploaded file exceeds the size limit', 'file size limit mb', 'my save is too big', 'website wont take my large save'] },
    { q: '“PS5 saves not currently supported!”', st: 'website', top: 1, a: 'No volunteer PS5 is connected right now. Try again later. You can see which consoles are online at [garlicsaves.com/stats](https://garlicsaves.com/stats).', k: ['ps5 saves not currently supported', 'ps5 not supported website', 'no ps5 worker online'] },
    { q: 'The decrypted files are still unreadable', st: 'edit', a: 'The game adds its own encryption on top. Remove this second layer with [[save-decrypters]].', k: ['decrypted files unreadable gibberish', 'file still encrypted after decrypting', 'random characters in hex editor', 'second layer encryption'] },
    { q: '“Invalid zip file”', st: 'website', a: 'The archive can’t be read. Create a new ZIP from the original files and upload that. Only ZIP archives are accepted.', k: ['invalid zip file', 'file must be a zip file', 'rar 7z not accepted', 'zip upload fails'] },
    { q: 'Decrypting fails', st: 'website', a: ['Upload the original encrypted file: `sdimg_` for PS5, or the save **and** its `.bin` file from the same export for PS4.', 'Do not upload a whole console backup, only the extracted saves: [[backup-extract]].', 'Check that each file is at most 64 MB.', 'Check at [garlicsaves.com/stats](https://garlicsaves.com/stats) that consoles are online, then start the job again.'], k: ['decrypt failed', 'decryption error', 'decrypt not working', 'cannot decrypt save', 'job failed decrypt'] }
  ], go: ['save-decrypters', 'programs'] },

{ id: 'encrypt', g: 'web', t: 'Encrypt a save', s: 'Encrypt a save', url: 'https://garlicsaves.com/encrypt', auth: 1,
  intro: 'Encrypt turns the edited folder back into a save for the console and assigns it to the chosen account.',
  k: ['encrypt save', 'turn folder back into save', 'repack save after editing', 'encrypt edited save'],
  need: ['Complete decrypted folder with `sce_sys/param.sfo`', 'Profile of the target account in the [Dashboard](https://garlicsaves.com/dashboard): [[resign|how to add one]]'],
  steps: ['Check that all original files are in the folder, including those you did not edit.', 'Open **Encrypt** and choose the target profile.', 'Upload the folder or a ZIP of it. The website detects the name and size.', 'Click **Encrypt** and wait for **done**.', 'Compare the old and new account IDs on the job page.', 'Click **Download Result**. Do not decrypt the result again.', 'Transfer it to the PS5 with GarlicTransfer: [[pc-to-ps5]].'],
  check: ['PS5: the result contains an `sdimg_` file.', 'PS4: the result contains the save and the `.bin` file.'],
  tip: 'Process one save slot per job: the website only uses the first folder that contains `sce_sys`. For GTA 6, keep the `chives.dat` file in the folder. Garlic SaveMgr needs it for importing.',
  probs: [
    { q: '“No sce_sys folder found”', st: 'website', a: ['[[decrypt|Decrypt the save]] again and turn on **Include sce_sys folder**.', 'Put your edited files into that folder and encrypt the whole folder.'], k: ['no sce_sys folder found', 'sce sys missing', 'include sce_sys'] },
    { q: '“No sce_sys/param.sfo found in zip”', st: 'website', a: '`param.sfo` is missing or in the wrong folder. Zip the whole decrypted folder again, with `sce_sys` inside it.', k: ['no sce_sys param sfo found in zip', 'missing param sfo inside sce_sys', 'param sfo missing'] },
    { q: '“param.sfo is empty”', st: 'website', a: 'Upload the complete decrypted ZIP with all original metadata files.', k: ['param sfo is empty', 'could not read savedata blocks from param sfo'] },
    { q: 'The game reports corrupted data', st: 'game', top: 1, a: ['Restore the original save and check that it loads. The game verifies a checksum, so a small mistake is enough.', 'Change only one value at a time, then encrypt and test again.', 'If the game has its own encryption, encrypt the file with the same tool again: [[save-decrypters]]. This also corrects checksums.'], k: ['save corrupted in game', 'game says save data is corrupted', 'corrupted data after editing', 'save broken damaged after edit', 'checksum error'] },
    { q: 'Encrypting fails on the website', st: 'website', a: ['Check that the folder contains `sce_sys/param.sfo` and all original files.', 'Upload one save slot per job. The website only uses the first folder that contains `sce_sys`.', 'Choose the target profile and start the job again.'], k: ['encrypt failed website', 'encryption error', 'cannot encrypt', 'job failed encrypt'] },
    { q: 'Only one of my save slots was encrypted', st: 'website', a: 'The website only uses the first folder that contains `sce_sys`. Process one save slot per job.', k: ['only one slot encrypted', 'multiple save slots', 'several saves in one zip encrypt'] }
  ], go: ['resign', 'decrypt', 'pc-to-ps5', 'programs'] },

{ id: 'create-save', g: 'web', t: 'Create a new save', s: 'Create a new save', url: 'https://garlicsaves.com/createsave', auth: 1,
  intro: 'Create Save packs files into a new save. Unlike with Encrypt, you enter the name and size yourself.',
  k: ['create save from files', 'build new save', 'createsave blocks size', 'encrypt or create save which one'],
  need: ['`sce_sys` folder with `param.sfo` and `keystone`', 'Profile of the target account in the [Dashboard](https://garlicsaves.com/dashboard): [[resign|how to add one]]', 'Name and block count of a real save from the same edition'],
  steps: ['Open **Create Save** and choose the target profile.', 'Drop the folder with the decrypted files, including `sce_sys`.', 'Enter the **Save Name** exactly as in the real save. Upper and lower case must match too.', 'Enter the size in blocks, for example `96` or `0x60`. The allowed range is 32 to 327,680 blocks.', 'Normally leave **Ignore second-layer checks** off.', 'For PS5, also turn on **PS5 save**.', 'Click **Create Save** and wait for **done**.', 'Download the result and transfer it with GarlicTransfer: [[pc-to-ps5]].'],
  tables: [{ h: 'Encrypt or Create Save?', c: ['Tool', 'When to use it', 'Success rate'], r: [['[[encrypt|Encrypt]]', 'You have a decrypted save with a valid `param.sfo`. The name and size are read from it.', '93%'], ['Create Save', 'You need to set the name and size yourself.', '53%']], note: 'According to the [GarlicSaves statistics](https://garlicsaves.com/stats), viewed on 29 December 2026. The rates change constantly.' }],
  tip: 'Read the block count from the real save and use the **blocks** field, not the MB field. The conversion is not consistent in the source code.',
  probs: [
    { q: '“Invalid save name.”', st: 'website', a: 'Copy the folder name from a real save. Upper and lower case must match.', k: ['invalid save name', 'what save name to enter'] },
    { q: '“Invalid save size.”', st: 'website', a: 'Enter a whole number from 32 to 327,680 blocks.', k: ['invalid save size', 'invalid save blocks', 'how many blocks'] },
    { q: 'The “PS5 save” option is missing', st: 'website', a: 'No volunteer PS5 is connected right now. Try again later.', k: ['ps5 save option missing', 'no ps5 checkbox create save'] },
    { q: 'Create Save shows status “failed”', st: 'website', a: 'Compare the name and block count with a real save. If you have a valid `param.sfo`, use [[encrypt]] instead.', k: ['create save failed', 'status failed createsave', 'creating save not working'] }
  ], go: ['resign', 'encrypt', 'pc-to-ps5'] },

{ id: 'backup-extract', g: 'web', t: 'Extract saves from a backup', s: 'Extract saves from a backup', url: 'https://garlicsaves.com/backup-extract', auth: 1,
  intro: 'This page is meant to pull individual saves out of a backup file so that you can process them further.',
  k: ['extract saves from backup', 'backup file archive dat', 'get save from ps4 backup'],
  need: ['GarlicSaves account', 'Backup file and an untouched copy of it'],
  steps: ['Sign in and open the page.', 'Read the notes on the page, especially on accepted files and sizes.', 'Upload the backup file and start the job.', 'Download and extract the result.', 'Check that it contains `sdimg_` files (PS5) or pairs with a `.bin` file (PS4).', 'Continue with [[resign]] or [[decrypt]].'],
  extra: [{ h: 'Documented alternative', list: ['**PS5:** GarlicTransfer copies saves directly from the console, without a backup file: [[ps5-to-pc]].', '**PS4:** Copy saves to a USB drive. They are stored there under `PS4/SAVEDATA/`.'] }],
  warn: '**Not fully checked:** This page is only visible after signing in. The steps there may differ slightly.',
  probs: [
    { q: 'The page only shows the sign-in form', st: 'website', a: 'Sign in first, then open the address again.', k: ['page only shows sign in form', 'redirects to login'] },
    { q: 'Decrypt rejects my backup file', st: 'website', a: 'Do not upload the whole backup, only the extracted saves.', k: ['decrypt rejects backup file', 'upload whole backup'] },
    { q: 'How do I get a save off a PS4?', st: 'download', a: 'Copy it to a USB drive on the PS4. The files are then under `PS4/SAVEDATA/`. Take both files: the save and the `.bin` file with the same name.', k: ['copy save from ps4', 'ps4 usb save', 'get save off ps4', 'export ps4 save', 'put ps4 save onto pc'] }
  ], go: ['resign', 'decrypt', 'ps5-to-pc'] },

{ id: 'region', g: 'web', t: 'Change the region of a save', s: 'Change the region',
  intro: 'Each edition of a game has its own Title ID, for example for Europe or the USA. A PS5 save only appears if its ID matches the installed game.',
  k: ['change region of save', 'reregion save', 'us save on eu game', 'different region save', 'title id does not match', 'convert ppsa id', 'save from other edition disc digital'],
  need: ['Encrypted PS5 save (PPSA) of your source edition', 'Title ID of the installed game: [[title-id]]', 'A “dummy save”: a new save that the target account created with the installed game'],
  stepsTitle: 'In GarlicTransfer',
  steps: ['Start the installed game once with the target account and save. Download this dummy save: [[ps5-to-pc]].', '[[decrypt|Decrypt]] it and find the file `sce_sys/keystone`.', 'Open [[local-files]], choose your source save and click **More ▾ → ReRegion…**.', 'Enter the target Title ID under **Replace with**, click **Choose keystone…** and select the file.', 'Click **Apply**. Choose the target account and click **More ▾ → Resign**.', 'Upload the result: [[pc-to-ps5]].'],
  extra: [{ h: 'By hand, also for PS4', steps: ['Decrypt the source save and the dummy save, both with their `sce_sys` folder.', 'In the dummy save, replace the game files with those from the source save. Do not touch its `sce_sys` folder.', '[[encrypt|Encrypt]] the dummy save for the target account.'] }],
  warn: '**The page garlicsaves.com/reregion does not work:** it showed an error (404) on 29 December 2026. Use one of the methods here.',
  probs: [
    { q: 'The save is from another region', st: 'game', top: 1, a: ['Find the Title ID of the installed game: [[title-id]].', 'Compare it with the Title ID of the save. If they differ, follow [[region]] to change it.', 'Not every game accepts saves from another edition.'], k: ['save from different region', 'us save on european game', 'eu disc us save', 'title id does not match installed game', 'wrong region', 'save for another version of the game ppsa'] },
    { q: '“Choose the target region keystone…”', st: 'edit', a: 'With **Use remote oracle** on, the keystone is required. Without it, it is optional. You find it as `sce_sys/keystone` in a decrypted save that the installed game created.', k: ['choose the target region keystone', 'what is keystone where', 'keystone required'] },
    { q: 'ReRegion… is grayed out', st: 'edit', a: 'It is a PS4 save. Use the manual method in [[region]].', k: ['reregion greyed out', 'reregion button disabled', 'cannot click reregion'] },
    { q: 'The game rejects the save from another edition', st: 'game', a: 'Not every game accepts saves from another edition.', k: ['game rejects reregion save', 'region changed but still not working'] },
    { q: 'garlicsaves.com/reregion shows an error (404)', st: 'website', a: 'The page does not work. Change the region in GarlicTransfer or by hand instead: [[region]].', k: ['reregion page 404', 'reregion website not found', 'page not found reregion'] }
  ], go: ['decrypt', 'encrypt', 'title-id', 'local-files', 'ps5-to-pc', 'pc-to-ps5'] },

/* Edit a save */
{ id: 'unreal-editor', g: 'edit', t: 'Edit Unreal Engine saves', s: 'Unreal save editor', url: 'https://garlicsaves.com/saveeditor', auth: 1,
  intro: 'The editor displays and changes `.sav` files from games built with Unreal Engine 4 or 5 (GVAS format). For other games, see [[apollo]] and [[save-decrypters]].',
  k: ['edit save file', 'change money items level', 'give myself more money', 'get unlimited money in a game', 'how to edit my save', 'ue4 ue5 save editor', 'edit sav file', 'unreal engine gvas', 'modify save values'],
  need: ['Decrypted save: [[decrypt]]', 'A `.sav` file in GVAS format or a ZIP file'],
  steps: ['Find the `.sav` file in the decrypted folder and make a copy.', 'Drag the file into the editor.', 'Use **Search properties…** to find a value. **Expand All** opens all sections.', 'Change only one value. Do not change the type or name of the entry.', 'Click **Download Modified Save**.', 'Replace the original file in the folder. The file name must stay exactly the same.', '[[encrypt|Encrypt]] the whole folder and [[pc-to-ps5|transfer it]].'],
  check: ['Check in the game that the value is correct and that saving and reloading work.'],
  tip: 'If you cannot sign in, try the separate [uesave editor](https://trumank.github.io/uesave/) by trumank. It also opens `.sav` files in the browser.',
  probs: [
    { q: 'The file does not open in the editor', st: 'edit', a: 'It is still encrypted, compressed or not in GVAS format. [[decrypt|Decrypt]] the save first. If the game has its own encryption, continue with [[save-decrypters]].', k: ['file does not open in editor', 'not a valid gvas save file missing gvas header', 'gvas v1 saves are not yet supported', 'failed to parse save', 'sav file wont open'] },
    { q: 'The game rejects my edited save', st: 'game', a: 'Restore the original and change only one value at a time. Do not change the type or name of an entry, and keep the file name exactly the same.', k: ['game rejects edited save', 'edited save does not load', 'game crashes after editing save', 'save not working after edit', 'modified save doesnt work'] },
    { q: '“No .sav file found in zip”', st: 'edit', a: 'The ZIP must contain a decrypted `.sav` file. If your game has no `.sav` file, it is probably not an Unreal Engine game. Try [[apollo]] instead.', k: ['no sav file found in zip', 'my game has no sav file'] }
  ], go: ['decrypt', 'encrypt', 'pc-to-ps5'] },

{ id: 'apollo', g: 'edit', t: 'Apply cheats and patches with Apollo', s: 'Apollo: cheats and patches', url: 'https://bucanero.github.io/apollo-patcher/', auth: 2,
  intro: 'Apollo Save Patcher by bucanero applies ready-made codes to decrypted saves. On GarlicSaves, the link is called “Patch Save”.',
  k: ['apply cheats to save', 'apollo save patcher', 'savepatch codes', 'max money cheat', 'patch save', 'unlock everything cheat codes'],
  need: ['Decrypted game file: [[decrypt]]', 'A patch file (`.savepatch`) or a match in the built-in search'],
  steps: ['Drop the game file under **Save data**, not the `sdimg_` file.', 'Open **Find a game…** and search by game or Title ID. Alternatively, drop your own `.savepatch` file.', 'Check that the Title ID and file name match your save.', 'Select only the codes you want.', 'Click **Apply**. The page shows how many codes were applied. The **Engine log** lists every change and error.', 'Check the bytes with **View hex** if you like, then click **Download patched save**. Put the file back under its original name.', '[[encrypt|Encrypt]] the whole folder.'],
  tip: 'The patcher is also available for Windows, macOS and Linux. Cheats in online games can lead to bans.',
  probs: [
    { q: 'A code is not applied', st: 'edit', a: 'Check the game version, Title ID and file. The save must be decrypted.', k: ['cheat code not applied', 'apollo code does nothing', '0 codes applied', 'patch not working'] },
    { q: 'The value is wrong after patching', st: 'edit', a: 'Leave the byte order on **auto** first. Only change it if the patch notes say so.', k: ['wrong value after patching', 'weird number money after cheat'] },
    { q: 'My game cannot be found in Apollo', st: 'edit', a: 'The database has no patch for it. You need your own `.savepatch` file.', k: ['game not in apollo', 'no cheats for my game', 'apollo cannot find game'] }
  ], go: ['decrypt', 'encrypt'] },

{ id: 'save-decrypters', g: 'edit', t: 'Remove a game’s own encryption', s: 'Second-layer decrypters', url: 'https://bucanero.github.io/save-decrypters/', auth: 2,
  intro: 'Some games add their own encryption to their files. This page removes this second layer for 110 games and puts it back afterwards.',
  k: ['second layer encryption', 'game own encryption', 'save decrypters', 'decrypted save still encrypted', 'double encrypted'],
  need: ['Decrypted save: [[decrypt]]', 'A game that is listed on the page'],
  steps: ['Choose the console and game.', 'Load the file named on the page from your folder.', 'Decrypt it and save the result.', 'Edit the file, for example with [[apollo]].', 'Encrypt the edited file again with the same tool. This also corrects checksums.', 'Put the file back into the folder under its original name.', '[[encrypt|Encrypt]] the whole folder with GarlicSaves.'],
  tables: [{ h: 'Two layers, two tools', c: ['Layer', 'Tool'], r: [['Console encryption', 'GarlicSaves: [[decrypt]] and [[encrypt]]'], ['Game encryption', 'Save Decrypters']] }],
  tip: 'The page has groups for PS3, PS4, PS Vita and PSP, but no separate group for PS5.',
  probs: [
    { q: 'The Save Decrypters result is unreadable', st: 'edit', a: 'You chose the wrong game or console, or the file still has the console’s encryption. [[decrypt|Decrypt it]] with GarlicSaves first.', k: ['save decrypters result unreadable', 'save decrypter garbage output'] },
    { q: 'My game is not listed in Save Decrypters', st: 'edit', a: 'The [GitHub project](https://github.com/bucanero/save-decrypters) has more tools for the command line.', k: ['game not listed save decrypters', 'no decrypter for my game'] }
  ], go: ['decrypt', 'encrypt', 'apollo'] },

/* Look something up */
{ id: 'account-id', g: 'look', t: 'Check your account ID', s: 'Account ID check',
  intro: 'Paste the account ID you found. This page checks the format, adds a missing 0 and converts the long decimal number.',
  k: ['check my account id', 'account id converter', 'convert decimal account id to hex', 'account id format', 'account id too short'],
  custom: 'account',
  stepsTitle: 'Where to find it',
  steps: ['**With a PS4:** copy a PS4 save to a USB drive. The folder name under `PS4/SAVEDATA/` is the account ID.', '**Without a PS4:** download a save with GarlicTransfer: [[ps5-to-pc]]. The app shows the ID of a downloaded save.', 'Compare it with a save that this user created, then enter it in the [Dashboard](https://garlicsaves.com/dashboard).'],
  tip: 'The check only looks at the format. It cannot tell whether the ID belongs to the right person.',
  probs: [
    { q: 'My account ID has only 15 characters', st: 'website', top: 1, a: 'Put a 0 at the front so that it has 16 characters. Some tools leave out a leading zero. Example: `123456789abcdef` becomes `0123456789abcdef`.', k: ['account id only 15 characters', 'account id has 15 digits', 'account id too short', 'account id one character missing', 'leading zero missing account id'] }
  ], go: ['resign', 'title-id', 'terms'] },

{ id: 'title-id', g: 'look', t: 'Find the Title ID of a game', s: 'Title ID of a game', url: 'https://garlicsaves.com/tools/title-lookup', auth: 0,
  intro: 'This tool searches more than 67,000 PlayStation titles by name or Title ID.',
  k: ['find title id', 'where is the title id', 'what is ppsa cusa number', 'game id lookup', 'which region is my game', 'where is title id on disc'],
  steps: ['Enter a game name or ID, at least 2 characters.', 'Compare **Title ID**, **Game**, **Region** and **Platform** in the table.', 'Find the region and platform of your installed game.', 'Write down the ID. You need it when uploading external saves: [[pc-to-ps5]].', 'If needed, open the store page with **PSN** or the update list with **Patches**.'],
  tables: [{ h: 'Example: PS5 results for “Astro Bot”', c: ['Title ID', 'Region', 'Platform'], r: [['PPSA21564', 'US', 'PS5'], ['PPSA21567', 'EU', 'PS5'], ['PPSA21568', 'AS (Asia)', 'PS5']] }],
  check: ['Compare the ID with an existing save of the same game. This is safer than relying on the name alone.'],
  tip: 'For digital games, the ID is often also in the address of the product page in the PlayStation Store. For discs, it is on the case or the disc.',
  probs: [
    { q: 'The title lookup shows too many results', st: 'website', a: 'At most 50 are shown. Enter a more specific name. “Astro Bot” also lists the older PS4 game “Rescue Mission”.', k: ['title lookup too many results'] },
    { q: 'One game has several Title IDs', st: 'website', a: 'Regions, demos and editions have their own IDs. The installed version is the one that counts.', k: ['several title ids for one game', 'which ppsa is mine', 'which title id is correct'] }
  ], go: ['region', 'sfo-viewer', 'pc-to-ps5'] },

{ id: 'sfo-viewer', g: 'look', t: 'View a save’s metadata', s: 'param.sfo viewer', url: 'https://garlicsaves.com/tools/sfo-viewer', auth: 2,
  intro: 'The `param.sfo` file lists details such as the game, Title ID and version. The viewer reads it in your browser and uploads nothing.',
  k: ['param sfo viewer', 'which game is this save for', 'check title id of save', 'see account id in save', 'view metadata'],
  need: ['`param.sfo` from a decrypted save, or a ZIP file that contains it'],
  steps: ['[[decrypt|Decrypt]] the save with **Include sce_sys folder** turned on.', 'Drag `param.sfo` from the `sce_sys` folder, or the whole ZIP file, into the box.', 'Read the summary at the top: title, **Title ID**, **Platform** and **Save directory**. All fields are in the table below it.', 'Compare the Title ID with the installed game: [[title-id]].'],
  check: ['The Title ID matches the game installed on the target PS5.', 'The table shows readable values and is not empty.'],
  tip: 'Use the viewer before encrypting. That way you notice a wrong Title ID before you transfer the save.',
  probs: [
    { q: 'The param.sfo viewer shows nothing', st: 'website', a: 'The file is still encrypted. [[decrypt|Decrypt it]] first.', k: ['sfo viewer shows nothing', 'param sfo viewer empty'] },
    { q: 'I want to change a value in param.sfo', st: 'edit', a: 'The viewer only displays data. To change the account, see [[resign]]. To change the region, see [[region]].', k: ['edit param sfo', 'change account id in param sfo'] }
  ], go: ['resign', 'decrypt', 'encrypt', 'region', 'title-id'] },

{ id: 'ps5-updates', g: 'look', t: 'Check PS5 game updates', s: 'PS5 game updates', url: 'https://garlicsaves.com/tools/ps5-updates', auth: 0,
  intro: 'This tool shows the latest update for a PS5 game if you know the technical address of the update file.',
  k: ['ps5 update lookup', 'latest game version', 'version xml sc pkg', 'required firmware for game update'],
  need: ['Address of a `version.xml` file or a file ending in `_sc.pkg`'],
  steps: ['Find the address: from `app_sc.pkg` on the game disc, from the license database ([[entitlements]]) or from a known update.', 'Paste the full address into the field.', 'Click **Look up**.', 'Read the version, size, required system software and package address.'],
  extra: [{ h: 'Allowed servers', list: ['`sgst.prod.dl.playstation.net`', '`gst.prod.dl.playstation.net`', '`ares.dl.playstation.net`', '`zeus.dl.playstation.net`'] }],
  probs: [
    { q: '“URL host must be one of…”', st: 'website', a: 'Only four Sony servers are allowed: `sgst.prod.dl.playstation.net`, `gst.prod.dl.playstation.net`, `ares.dl.playstation.net` and `zeus.dl.playstation.net`.', k: ['url host must be one of', 'update lookup server message'] },
    { q: 'I only have a PlayStation Store link', st: 'website', a: 'Store links do not work. On the PS5, highlight the game, press the Options button and check for updates.', k: ['store link update lookup', 'check for updates ps5 game'] }
  ], go: ['title-id', 'entitlements'] },

{ id: 'file-paths', g: 'look', t: 'Search system file paths', s: 'System file paths', url: 'https://garlicsaves.com/tools/fs-browser', auth: 0,
  intro: 'The Filesystem Browser is a reference for folders and files in the PS4 and PS5 system. It does not access your console.',
  k: ['filesystem browser', 'where are saves on the console system path', 'savedata_prospero folder'],
  steps: ['Choose **Both**, **PS4** or **PS5**.', 'Enter part of the path or file name, at least 2 characters.', 'Read **Path**, **Type**, **Size** and **Platform**.', 'If there are 50 or more results, use a more specific search term.'],
  tables: [{ h: 'Example: searching for “savedata” on PS5', c: ['Path', 'Type'], r: [['`/user/savedata`', 'Folder'], ['`/user/home/150c0b98/savedata_prospero`', 'Folder (example user number)'], ['`/system_data/savedata_prospero`', 'Folder']], note: 'These system folders are not accessible on a normal PS5. You do not need the paths for GarlicTransfer.' }],
  probs: [
    { q: 'The Filesystem Browser finds nothing', st: 'website', a: 'Switch to **Both** and search only for the file name.', k: ['filesystem browser no results'] },
    { q: 'A path looks different on my console', st: 'website', a: 'User numbers such as `150c0b98` differ on every console.', k: ['path different on my console', 'user number folder'] }
  ], go: ['functions', 'entitlements'] },

{ id: 'functions', g: 'look', t: 'System functions', s: 'System functions', dev: 1, url: 'https://garlicsaves.com/tools/function-lookup', auth: 0,
  intro: 'For developers: this tool shows which PS5 system library contains a Sony function. You do not need it for transferring saves.',
  k: ['function lookup sprx library', 'sceSaveDataMount'],
  steps: ['Enter at least 3 characters of a function name, for example `sceSaveData`.', 'Read **Function** and **Library** in the table.', 'If needed, search for the library name in the Filesystem Browser: [[file-paths]].'],
  tables: [{ h: 'Example: searching for “sceSaveDataMount”', c: ['Function', 'Library'], r: [['`sceSaveDataMount`', '`libSceSaveData.sprx`'], ['`sceSaveDataMount2`', '`libSceSaveData.sprx`'], ['`sceSaveDataMount3`', '`libSceSaveData.native.sprx`'], ['`sceSaveDataMount5`', '`libSceSaveData.sprx`']] }],
  tip: 'The database covers more than 18,000 functions.',
  probs: [
    { q: 'The function lookup finds nothing', st: 'website', a: 'Check the spelling or enter only the start of the name.', k: ['function lookup no results'] },
    { q: 'A newer function is missing', st: 'website', a: 'The data comes from PS5 software 6.02. Newer functions may be missing.', k: ['function missing newer firmware'] }
  ], go: ['file-paths', 'syscalls', 'error-codes'] },

{ id: 'syscalls', g: 'look', t: 'System calls', s: 'System calls', dev: 1, url: 'https://garlicsaves.com/tools/syscalls', auth: 0,
  intro: 'For developers: a table of kernel calls for PS4 (618 entries) and PS5 (723 entries). You do not need it for transferring saves.',
  k: ['syscall reference kernel', 'mmap syscall number'],
  steps: ['Choose **PS4** or **PS5**. The numbers can differ.', 'Enter a name or number, for example `mmap` or `477`.', 'Read **Dec** (decimal), **Hex** and **Name**.', 'If available, open the documentation with **Man Page**.'],
  tables: [{ h: 'Example: searching for “mmap” on PS5', c: ['Decimal', 'Hex', 'Name'], r: [['71', '0x47', '`sys_compat.mmap`'], ['197', '0xC5', '`sys_compat6.mmap`'], ['477', '0x1DD', '`sys_mmap`'], ['628', '0x274', '`sys_mmap_dmem`']] }],
  probs: [
    { q: 'A system call has a different name than expected', st: 'website', a: 'The wrong console is selected. Switch at the top.', k: ['syscall different name'] },
    { q: 'There is no “Man Page” link', st: 'website', a: 'Sony’s own calls often have no public documentation.', k: ['no man page syscall'] }
  ], go: ['file-paths', 'functions'] },

{ id: 'entitlements', g: 'look', t: 'Read the license database', s: 'License database', dev: 1, url: 'https://garlicsaves.com/tools/entitlements', auth: 0,
  intro: 'The Entitlement Dumper reads titles, IDs and package addresses from a console’s license database. It requires FTP access to system folders, which usually means a jailbroken console.',
  k: ['entitlement dumper', 'license database entitlement db', 'package url list'],
  need: ['Console with FTP access', 'The database file from the table below'],
  steps: ['Connect to the console by FTP and copy the file to your PC.', 'Do not change or delete the original on the console.', 'Drag the file into the box on the website.', 'Look through the list with **ID**, **Title** and **Package URL**.', 'If needed, click **Download CSV** and save the list.'],
  tables: [{ h: 'File location', c: ['Console', 'Path'], r: [['PS4', '`/system_data/priv/license/entitlement.db`'], ['PS5', '`/system_data/priv/license/entitlement4.db`']] }],
  warn: '**Privacy:** The file is read in your browser. However, entries with package addresses are sent to the shared GarlicSaves database.',
  probs: [
    { q: 'The license database file is not found', st: 'website', a: 'Compare the path and console. PS5 uses `entitlement4.db`.', k: ['entitlement db not found'] },
    { q: 'I do not want to share my license data', st: 'website', a: 'Do not use the Entitlement Dumper. Sharing the package addresses is part of how it works.', k: ['entitlement dumper privacy share data'] }
  ], go: ['ps5-updates'] },

{ id: 'webkit-shortcut', g: 'look', t: 'Create a home screen shortcut', s: 'WebKit shortcut', dev: 1, url: 'https://garlicsaves.com/webkit-shortcut-elf', auth: 1,
  intro: 'This tool builds a file that adds a shortcut to a web address on a jailbroken PS5. It does not work on a normal PS5.',
  k: ['webkit shortcut elf', 'add tile to ps5 home screen', 'build elf shortcut'],
  need: ['Jailbroken PS5 with a running ELF loader (port 9021)', 'PC and PS5 on the same network'],
  steps: ['Enter the **App Title**, which is the name of the tile.', 'Enter the **Title ID**: exactly 4 letters and 5 digits. Do not use the ID of an installed game.', 'Fill in **Deeplink URL** and **ELF Filename**.', 'If needed, choose an icon, background and music. Images are resized automatically.', 'Choose **Media** or **Game**.', 'Click **BUILD ELF**, then **Download ELF**.', 'Send the file to the PS5’s IP address on port 9021.', 'Wait for the message on the PS5 and test the new tile.'],
  tables: [{ h: 'Image and music requirements', c: ['File', 'Requirement'], r: [['Icon', '512 × 512 pixels'], ['Background', '1920 × 1080 pixels'], ['Music', 'about 87 seconds at most']] }],
  tip: 'Only use web addresses that you trust.',
  probs: [
    { q: '“Title ID must be 9 chars”', st: 'website', a: 'The ID must have exactly 9 characters: 4 letters and 5 digits.', k: ['title id must be 9 chars'] },
    { q: 'Sending the ELF file fails', st: 'setup', a: 'Check the IP address, network and ELF loader.', k: ['send elf fails', 'elf payload not sending port 9021'] },
    { q: 'The ELF download is no longer available', st: 'website', a: 'Old files are removed after about one hour. Build it again.', k: ['elf download expired'] }
  ], go: ['jailbroken-ps5', 'programs'] },

/* Background */
{ id: 'download-guide', g: 'more', t: 'Download guide', s: 'Download guide',
  intro: 'Read or print the 35-page handbook in 13 languages. These PDFs reflect the 29 December 2026 edition, with the current limits and prices.',
  k: ['download handbook pdf', 'download guide', 'pdf', 'download pdf', 'handbook as pdf', 'print the handbook', 'handbook in another language', 'german spanish french portuguese arabic chinese korean japanese translation'],
  custom: 'downloads',
  // Language code, name, name in English, file size. The files are downloads/garlic-handbook-<code>.pdf
  files: [
    ['en', 'English', 'English', '4.2 MB'],
    ['de', 'Deutsch', 'German', '4.2 MB'],
    ['es', 'Español', 'Spanish', '4.6 MB'],
    ['fr', 'Français', 'French', '4.4 MB'],
    ['nl', 'Nederlands', 'Dutch', '4.4 MB'],
    ['pt', 'Português', 'Portuguese', '4.4 MB'],
    ['tr', 'Türkçe', 'Turkish', '4.6 MB'],
    ['ru', 'Русский', 'Russian', '4.6 MB'],
    ['uk', 'Українська', 'Ukrainian', '5.0 MB'],
    ['ar', 'العربية', 'Arabic', '2.8 MB'],
    ['ja', '日本語', 'Japanese', '3.1 MB'],
    ['zh', '简体中文', 'Chinese', '7.4 MB'],
    ['ko', '한국어', 'Korean', '5.4 MB']
  ],
  probs: [], go: [] },

{ id: 'terms', g: 'more', t: 'Key terms', s: 'Key terms',
  intro: 'The words you will meet in the guides.',
  k: ['what does it mean glossary terms', 'what is sdimg', 'what is sce_sys', 'what is jailbreak', 'what is title id', 'what is ofw'],
  tables: [{ h: '', c: ['Term', 'Meaning'], r: [
    ['Account ID', 'Identifies a PSN account and is not the PSN name. GarlicSaves needs the 16-character form (0–9, a–f). **If it has only 15 characters, put a 0 at the front.** GarlicTransfer also accepts the long decimal number.'],
    ['Title ID', 'Game ID made of PPSA (PS5) or CUSA (PS4) and five digits. Each region and edition can have its own.'],
    ['PS5 save', 'One encrypted file whose name starts with `sdimg_`.'],
    ['PS4 save', 'Two files that belong together: the save and the `.bin` file with the same name.'],
    ['sce_sys', 'Folder with metadata inside the decrypted save. It is needed for encrypting.'],
    ['Jailbreak', 'A modified console. You do not need one for normal transfers.']] }],
  warn: '**Back up first.** Always keep an untouched copy of the original. The operator [warns](https://garlicsaves.com/disclaimer) about data loss and possible account bans, especially with online games.',
  probs: [
    { q: 'What is an sdimg_ file?', st: 'download', a: 'It is a PS5 save: one encrypted file whose name starts with `sdimg_`. To see the game files inside, [[decrypt]] it.', k: ['what is sdimg file', 'sdimg_ file meaning'] }
  ], go: ['setup-app'] },

{ id: 'programs', g: 'more', t: 'Related programs', s: 'Related programs',
  intro: 'Besides GarlicSaves and GarlicTransfer, there are other programs for PlayStation saves. The tables show which one is meant for what.',
  k: ['other programs', 'garlic savemgr', 'save garage gta', 'garlic cli command line api', 'garlic worker volunteer', 'alternative tools'],
  tables: [
    { h: 'By earthonion, the developer of GarlicSaves', c: ['Program', 'Purpose', 'Jailbreak'], r: [
      ['[Garlic SaveMgr](https://github.com/earthonion/garlic-savemgr)', 'Decrypts, encrypts and imports saves directly on the PS5. You use it in the browser on port 8082.', 'yes'],
      ['[Garlic Save Companion](https://github.com/earthonion/garlic-save-companion)', 'PS5 app for backing up and restoring saves to USB with the controller', 'yes'],
      ['[garlic-cli](https://github.com/earthonion/garlic-cli)', 'Uses GarlicSaves from the command line. Needs an API key with job access.', 'no'],
      ['[garlic-worker](https://github.com/earthonion/garlic-worker)', 'For volunteers: makes a jailbroken console available for GarlicSaves jobs', 'yes']] },
    { h: 'By other developers', c: ['Program', 'Purpose', 'Jailbreak'], r: [
      ['[Save Garage](https://github.com/NotHGM/save-garage)', 'Edits story mode saves of GTA VI and transfers them itself. It uses GarlicSaves for decrypting.', 'no'],
      ['[Apollo Save Patcher](https://bucanero.github.io/apollo-patcher/)', 'Applies ready-made codes: [[apollo]]', 'no'],
      ['[Save Decrypters](https://bucanero.github.io/save-decrypters/)', 'Removes a game’s own encryption: [[save-decrypters]]', 'no'],
      ['[uesave](https://trumank.github.io/uesave/)', 'Edits Unreal Engine saves: [[unreal-editor]]', 'no']] }],
  extra: [{ h: 'Download safely', list: ['Only download programs from the linked project pages.', 'On GitHub, open **Releases** and choose the file for your system.', 'Be careful with copies that have a similar name. Several exist for Save Garage.', 'Never paste commands that strangers send you.'] }],
  warn: '**Not tested:** The programs in the first table and Save Garage were not run. The details come from their project pages (29 December 2026).',
  probs: [
    { q: 'How do I edit a GTA 6 save?', st: 'edit', a: ['[Save Garage](https://github.com/NotHGM/save-garage) edits story mode saves of GTA VI and transfers them itself. No jailbreak is needed. It was not tested for this handbook.', 'If you decrypt and encrypt by hand, keep the `chives.dat` file in the folder.', 'Only download it from the linked project page. Several copies with a similar name exist.'], k: ['edit gta 6 save', 'gta vi save editor money', 'gta 6 save garage', 'chives dat'] }
  ], go: ['unreal-editor', 'apollo', 'save-decrypters'] },

{ id: 'about', g: 'more', t: 'Limits, rules and sources', s: 'Limits, rules and sources',
  intro: 'What this handbook is based on, and what could not be checked.',
  k: ['who made this handbook', 'is this official', 'sources', 'rules privacy policy'],
  extra: [
    { h: 'What was tried out', list: ['Public GarlicSaves tools: the search examples in this handbook, the param.sfo viewer with a test file and the Update Lookup with a store link. The Entitlement Dumper was not used.', 'Apollo Save Patcher: a test code applied to a test file.', 'GarlicTransfer: the menus and dialogs of version 0.4.31 in the developer’s preview with a simulated console. For version 0.4.35, only the release notes and the source code were checked.'] },
    { h: 'What could not be tried', list: ['Nothing was tested on a real PS5 or PS4, so no real save was transferred.', 'Pages behind the sign-in were not accessible. Their button names come from the public source code and may differ slightly.', '“Extract Backup Saves” is not included in the source code: [[backup-extract]].'] },
    { h: 'Rules and privacy', list: ['Only use saves that you own or are allowed to use.', 'Volunteers process free jobs. Do not upload private documents or passwords.', 'Never share the `config.ini` file. It can contain your access key.'] },
    { h: 'Sources', list: ['[earthonion on GitHub](https://github.com/earthonion), developer of GarlicSaves and GarlicTransfer', '[Public GarlicSaves tools](https://garlicsaves.com/tools) and [statistics](https://garlicsaves.com/stats), opened on 29 December 2026', '[GarlicSaves technical documentation](https://garlicsaves.com/api/docs)', '[Website source code](https://github.com/earthonion/HTOS-web), also the source of the error code list', '[GarlicTransfer 0.4.35 instructions and source code](https://github.com/earthonion/GarlicTransfer/tree/v0.4.35)', '[Garlic SaveMgr](https://github.com/earthonion/garlic-savemgr), [Apollo Save Patcher](https://bucanero.github.io/apollo-patcher/) and [Save Decrypters](https://bucanero.github.io/save-decrypters/)', '[Privacy policy](https://garlicsaves.com/privacy) and [disclaimer](https://garlicsaves.com/disclaimer)'] }],
  tip: 'This handbook was compiled by [@mvknd](https://x.com/mvknd). GarlicSaves hosts this community guide. Its colors and font are based on garlicsaves.com.',
  thanks: 'Created and written by [@mvknd](https://x.com/mvknd). Special thanks to @NBA7 and @yesch for their valuable help and checking.',
  probs: [], go: ['backup-extract', 'programs'] }
];

/* Error codes with a written answer */
// Errors GarlicTransfer reports during a transfer.
const TRANSFER_CODES = [
  { codes: ['0x11'], m: 'No matching user on the PS5', st: 'setup', a: ['No user on the PS5 matches the account ID or pairing that was sent. Pair the PS5 again: [[locate-ps5]].', 'If you used a saved pairing, it may belong to another user of this PS5. Clear it with **Clear remembered pairings** first.'], note: 'The app shows this code, not the PS5.', k: ['request user is not exist', 'data transfer result 0x11', 'user not found on ps5'] },
  { codes: ['0x17'], m: 'The PS5 rejects the hardware ID', st: 'setup', a: 'Under **Settings → Advanced connection settings**, set **Client hardware ID** to 1, 2 or 3, then try again.', k: ['hardware mismatch', 'client hardware id refused'] },
  { codes: ['NW-102264'], m: 'The PS5 stopped the transfer', st: 'upload', a: ['Allow the app through the firewall and turn off any VPN. The PC and PS5 must be on the same network.', 'Re-sign the save for the correct account: [[resign]].', 'On the PS5, go back to the home screen, reopen **Data Transfer** and try again.'], k: ['connection closed after 0/24 bytes', 'ps5 stopped data transfer after the power button step', 'upload stopped by ps5', 'transfer cancelled aborted during upload'] },
  { codes: ['CE-120064-3'], m: 'An old GTA 6 save is still on the console', st: 'upload', a: 'Back up the old save, delete it and upload again.', note: 'According to a [libertycity.net guide](https://libertycity.net/guides/gta-6/10736-how-to-install-a-gta-6-save-on-ps5-use-someone-elses-save-without-a-jailbreak.html). Not officially confirmed.', k: ['gta 6 save error upload'] }
];
// PS4 code, PS5 code, meaning, what to try, 1 = meaning derived from the technical name.
const SAVE_CODES = [
  ['CE-33108-5', 'CE-107101-0', 'Save is currently in use', 'Close the game and try again.', 0],
  ['CE-33110-8', 'CE-107103-2', 'Permission denied', 'Check that the user is correct.', 0],
  ['CE-33111-9', 'CE-107104-3', 'Fingerprint mismatch', 'Check the region and the keystone: [[region]].', 0],
  ['CE-33112-0', 'CE-107105-4', 'Save already exists', 'Back up the old save, then delete it.', 0],
  ['CE-33113-1', 'CE-107106-5', 'Save not found', 'Check the Title ID ([[title-id]]) and the user.', 0],
  ['CE-33115-3', 'CE-107108-7', 'Not enough storage space', 'Free up space on the console.', 0],
  ['CE-33116-4', 'CE-107109-8', 'Internal error', 'Restart the console.', 0],
  ['CE-33119-7', 'CE-107112-2', 'File not found', 'Transfer the complete save again: [[pc-to-ps5]].', 0],
  ['CE-33120-9', 'CE-107113-3', 'Save is corrupted', 'Use the backup and encrypt again: [[encrypt]].', 0],
  ['CE-33122-1', 'CE-107115-5', 'Invalid signed-in user', 'Sign in with the target account.', 0],
  ['CE-37720-9', 'CE-107117-7', 'Backup in progress', 'Wait and try again.', 0],
  ['CE-34623-8', 'CE-107301-2', 'Not linked to PSN', 'Link the user to a PSN account.', 1],
  ['CE-34624-9', 'CE-107302-3', 'Owner does not match', 'Re-sign the save for the target account: [[resign]].', 1],
  ['CE-35193-1', 'CE-107306-7', 'Data is in use', 'Close the game.', 1],
  ['CE-35683-5', 'CE-107311-3', 'No space in cloud storage', 'Delete old cloud saves.', 1],
  ['CE-42039-8', 'CE-107319-1', 'Invalid version', 'Update the game and console.', 1],
  ['CE-42273-8', 'CE-107322-5', 'PS Plus required', 'Check your subscription.', 1],
  ['CE-42612-5', 'CE-107323-6', 'Database corrupted', 'Rebuild the database in Safe Mode.', 1]
];
// For every other code in codes.csv: what kind of error it is, judged by its technical name.
const FAMILIES = [
  [/SAVE_DATA|SAVEDATA/, 'a problem with saved data', 'Close the game and try again. If it started after a transfer, compare account, Title ID and files with the checklist in [[save-missing]].', 'save-missing'],
  [/APPLICATION_CRASH|_CRASH/, 'a game or app that crashed', 'If it started after you edited or replaced a save, restore the original save and change only one value at a time.', 'unreal-editor'],
  [/NO_SPACE|NOSPACE|ENOSPC|SPACE_LACK|NOT_ENOUGH_SPACE/, 'missing storage space', 'Free up space on the console and try again.', 'pc-to-ps5'],
  [/TROPHY/, 'a trophy problem', 'This is not caused by transferring saves. Look the code up on PlayStation support.', ''],
  [/SCE_(NET|HTTP|SSL|WLAN|DHCP|DTCP|NETCTL|NET_CTL|RESOLVER|HTTP2)|NETWORK/, 'a network connection problem', 'Check the connection of the PS5 and PC: same home network, no VPN, no guest Wi-Fi, no blocked ports. See [[locate-ps5]].', 'locate-ps5'],
  [/SCE_NP|TOOLKIT_NP|ACCOUNT|LOGIN/, 'a problem with PlayStation Network or the signed-in account', 'Check that the user is signed in to PSN and that the network is available, then try again.', ''],
  [/UPDATE|UPDATER|UPSRV/, 'a system or game update problem', 'Update the console and the game, then try again.', ''],
  [/RIF|ENTITLEMENT|LICENSE|DRM/, 'a license problem', 'Look the code up on PlayStation support. It is not caused by the save itself.', ''],
  [/SQLITE|DBRECOVERY|DBUTIL|LSDB|DATABASE/, 'a problem with the console’s database', 'Restart the console. If it comes back, look the code up on PlayStation support.', ''],
  [/INSTALL|PLAYGO|BGFT|DISC|BXCE|PKG/, 'a problem with installing or reading a game', 'This is not caused by transferring saves. Look the code up on PlayStation support.', '']
];
