const {app, BrowserWindow, Menu, Tray, screen, powerMonitor} = require('electron');
const path = require('node:path');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
let tray, overlay, timer, cleanup, paused = false, muted = false, minutes = 5;
function stop() {
  clearTimeout(cleanup);
  if (overlay && !overlay.isDestroyed()) overlay.destroy();
  overlay = null;
}
function arm() {
  clearTimeout(timer);
  if (!paused) timer = setTimeout(play, minutes * 60000);
}
function play() {
  if (overlay) return;
  if (powerMonitor.getSystemIdleState(1) === 'locked') { arm(); return; }
  clearTimeout(timer);
  const {bounds, workArea} = screen.getPrimaryDisplay();
  const taskbarInset = Math.max(0, bounds.y + bounds.height - workArea.y - workArea.height);
  overlay = new BrowserWindow({
    ...bounds, transparent: true, frame: false,
    show: false, focusable: false, skipTaskbar: true, resizable: false,
    hasShadow: false, alwaysOnTop: true,
    webPreferences: { sandbox: true, contextIsolation: true, backgroundThrottling: false }
  });
  const current = overlay;
  current.setIgnoreMouseEvents(true);
  current.setAlwaysOnTop(true, 'screen-saver');
  current.webContents.setAudioMuted(muted);
  current.once('ready-to-show', () => {
    if (current !== overlay) return;
    current.showInactive();
    cleanup = setTimeout(() => { stop(); arm(); }, 14600);
  });
  current.loadFile(path.join(__dirname, 'scene.html'), {
    query: {taskbarInset: String(taskbarInset)}
  }).catch(() => { if (current === overlay) { stop(); arm(); } });
}
function menu() {
  tray.setContextMenu(Menu.buildFromTemplate([
    {label:'Play scene now', click:play},
    {label:'Pause automatic playback', type:'checkbox', checked:paused,
      click:item=>{ paused=item.checked; if (paused) stop(); arm(); }},
    {label:'Mute sound', type:'checkbox', checked:muted,
      click:item=>{ muted=item.checked; if (overlay) overlay.webContents.setAudioMuted(muted); }},
    {label:'Repeat interval', submenu:[1,5,10,30].map(value=>({label:`${value} min`, type:'radio',
      checked:value===minutes, click:()=>{minutes=value; arm();}}))},
    {type:'separator'}, {label:'Quit', click:()=>app.quit()}
  ]));
}
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (tray) play(); });
  app.on('window-all-closed', () => {});
  app.whenReady().then(() => {
    tray = new Tray(path.join(__dirname,'flake.png'));
    tray.setToolTip('Santa Joke');
    tray.on('click', play);
    menu();
    powerMonitor.on('lock-screen', () => { stop(); arm(); });
    app.commandLine.hasSwitch('no-preview') ? arm() : play();
  });
  app.on('before-quit', () => { clearTimeout(timer); stop(); });
}
