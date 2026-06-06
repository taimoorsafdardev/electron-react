import { app, BrowserWindow, screen } from "electron";
import path from "path";

const isDev = process.env.NODE_ENV === "development";

app.on("ready", () => {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;
  const mainWindow = new BrowserWindow({
    width: Math.round(width * 0.8),
    height: Math.round(height * 0.8),
    minWidth: Math.round(width * 0.6),
    minHeight: Math.round(height * 0.6),
    webPreferences: {
      devTools: false,
    },
  });

  mainWindow.setMenuBarVisibility(false);

  if (isDev) {
    mainWindow.loadURL("http://localhost:5173");
  } else {
    mainWindow.loadFile(path.join(app.getAppPath(), "dist-react/index.html"));
  }
});
