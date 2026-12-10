const { app, BrowserWindow, shell } = require("electron");
const path = require("path");

const STORE_URL = "https://mostafa17-1992.github.io/smartstore-3d/web-github-pages/index.html?store=ST-1001";

function createWindow() {
  const isAr = (app.getLocale() || "").toLowerCase().startsWith("ar");
  const appTitle = isAr ? "متجـــــــ زريعة ستوديو  ــــــــر " : "Zree'a Studio";
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    title: appTitle,
    icon: path.join(__dirname, "build", "icon.png"),
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });
  win.on("page-title-updated", (e) => { e.preventDefault(); win.setTitle(appTitle); });
  win.loadURL(STORE_URL + "&_t=" + Date.now());
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (event, url) => {
    if (url.startsWith("tel:") || url.startsWith("mailto:") || url.startsWith("whatsapp:") ||
        url.includes("wa.me") || (!url.includes("github.io") && !url.startsWith("file://"))) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
