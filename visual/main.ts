import path from 'node:path';
import { app, BrowserWindow, ipcMain } from 'electron';
import { PythonShell, type Options } from 'python-shell';
import { type OptimizationResult } from './types';
// import { PythonShell, Options } from 'python-shell';
// import { OptimizationResult } from './types';

let mainWindow: BrowserWindow | null = null;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
        },
    });
    
    mainWindow.menuBarVisible = false;
    mainWindow.loadFile('index.html');
}

app.whenReady().then(createWindow);

ipcMain.on('run-optimization', (event, data: any) => {
    console.log('Received data for optimization:', data);
    const options: Options = {
        mode: 'json',
        pythonPath: 'python',
        args: [JSON.stringify(data)],
    };

    PythonShell.run(path.join(__dirname, '..', 'module', 'shipping.py'), options).then((results) => {
        const output = results[0] as OptimizationResult;
        console.log('Optimization Result:', output);
        event.reply('optimization-results', output);
    });
});