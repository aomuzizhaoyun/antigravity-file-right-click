    // local-file-open-menu-v1
    localOnly('local-file-open-menu:show', async (event, suppliedPath) => {
        const win = getTargetHubWindow(event.sender);
        if (process.platform !== 'win32' || !win || win.webContents !== event.sender ||
            event.senderFrame !== event.sender.mainFrame || !win.isFocused() ||
            typeof suppliedPath !== 'string' || suppliedPath.length > 1024) return;
        const fileSystem = require('node:fs/promises');
        const path = require('node:path').win32;
        const { fileURLToPath } = require('node:url');
        let file;
        try {
            if (/^file:\/\/\//i.test(suppliedPath)) {
                const url = new URL(suppliedPath);
                if (url.hostname || url.search) return;
                file = fileURLToPath(url);
            } else {
                file = suppliedPath;
            }
            if (!/^[a-z]:[\\/]/i.test(file) || /[:\x00-\x1f]/.test(file.slice(2))) return;
            file = await fileSystem.realpath(file);
            if (!/^[a-z]:[\\/]/i.test(file) || !(await fileSystem.stat(file)).isFile()) return;
        } catch {
            return;
        }
        const documentExt = new Set(['.txt','.md','.markdown','.pdf','.doc','.docx','.xls','.xlsx',
            '.ppt','.pptx','.rtf','.csv','.png','.jpg','.jpeg','.webp','.gif','.bmp','.mp3',
            '.wav','.mp4','.mkv','.json','.log','.zip','.rar','.7z']);
        const allowOpen = documentExt.has(path.extname(file).toLowerCase());
        function showError(error) {
            electron_1.dialog.showMessageBox(win, {type:'error', message:'无法打开文件', detail:String(error)});
        }
        const systemRoot = process.env.SystemRoot || 'C:\\Windows';
        const menu = electron_1.Menu.buildFromTemplate([
            {label: path.basename(file), enabled:false},
            {type:'separator'},
            {label:'选择打开方式…', enabled:allowOpen, click:() => {
                const child = require('node:child_process').spawn(
                    path.join(systemRoot,'System32','rundll32.exe'),
                    ['shell32.dll,OpenAs_RunDLL',file],
                    {stdio:'ignore', windowsHide:true});
                child.once('error',showError);
                child.unref();
            }},
            {label:'用默认程序打开', enabled:allowOpen, click:async () => {
                try {
                    const error = await electron_1.shell.openPath(file);
                    if (error) showError(error);
                } catch (error) { showError(error); }
            }},
            {label:'在资源管理器中显示', click:() => electron_1.shell.showItemInFolder(file)},
            {label:'复制绝对路径', click:() => electron_1.clipboard.writeText(file)}
        ]);
        if (win.isFocused()) menu.popup({window:win});
    });
