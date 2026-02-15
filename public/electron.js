const electron = require("electron");
const {
	app,
	BrowserWindow,
	ipcMain,
	Notification,
	globalShortcut,
	Menu
} = electron;
const isDev = require("electron-is-dev");
const menubar = require("menubar");

const path = require("path");

const MENU_BAR_WIDTH = 400;
const MENU_BAR_HEIGHT = 600;
const APP_NAME = "ZUZU";

const template = [
	{
		label: "Edit",
		submenu: [
			{ label: "Undo", accelerator: "CmdOrCtrl+Z", selector: "undo:" },
			{ label: "Redo", accelerator: "Shift+CmdOrCtrl+Z", selector: "redo:" },
			{ label: "Cut", accelerator: "CmdOrCtrl+X", selector: "cut:" },
			{ label: "Copy", accelerator: "CmdOrCtrl+C", selector: "copy:" },
			{ label: "Paste", accelerator: "CmdOrCtrl+V", selector: "paste:" },
			{
				label: "Select All",
				accelerator: "CmdOrCtrl+A",
				selector: "selectAll:"
			}
		]
	},
	{
		label: APP_NAME,
		submenu: [
			{
				label: "Quit",
				accelerator: "CmdOrCtrl+Q",
				click: () => app.quit()
			}
		]
	}
];

const mb = new menubar({
	width: MENU_BAR_WIDTH,
	height: MENU_BAR_HEIGHT,
	preloadWindow: true,
	tooltip: APP_NAME,
	icon: path.join(__dirname, "../assets/zuzu.png"),
	resizable: false
});

const getIndexPath = () => {
	if (isDev) {
		return "http://localhost:3000/";
	}
	return `file://${path.join(__dirname, "../build/index.html")}`;
};

const showNotification = (title, body) => {
	const notification = new Notification({ title, body });
	notification.show();
};

const toggleWindow = () => {
	if (mb.window && mb.window.isVisible()) {
		mb.hideWindow();
	} else {
		mb.showWindow();
		mb.window.focus();
	}
};

const registerShortcuts = () => {
	const macShortcut = globalShortcut.register(
		"CommandOrControl+shift+space",
		toggleWindow
	);

	const windowsShortcut = globalShortcut.register(
		"Super+shift+space",
		toggleWindow
	);

	if (!macShortcut || !windowsShortcut) {
		// Shortcut registration failed - this could happen if another app has claimed the shortcut
	}
};

const setupIpcHandlers = () => {
	ipcMain.on("showNoti", (event, message) => {
		showNotification(APP_NAME, message);
	});

	ipcMain.on("hideWindow", () => {
		mb.hideWindow();
	});
};

mb.on("ready", () => {
	mb.showWindow();
	mb.window.focus();

	setupIpcHandlers();
	registerShortcuts();

	Menu.setApplicationMenu(Menu.buildFromTemplate(template));
});

mb.on("after-create-window", () => {
	if (isDev) {
		mb.window.webContents.openDevTools();
		mb.setOption("alwaysOnTop", true);
	}

	mb.window.loadURL(getIndexPath());
});

// Not quit on all window close for macOS
mb.app.on("window-all-closed", () => {
	if (process.platform !== "darwin") {
		app.quit();
	}
});

// Unregister all shortcuts when quitting
mb.app.on("will-quit", () => {
	globalShortcut.unregisterAll();
});
