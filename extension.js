const vscode = require('vscode');
// подключаю модуль vscode для работы с его функциями
let now =String(new Date().getDay()) +":"+ String(new Date().getHours()) + ":"+String(new Date().getMinutes())
// в отдельной перемене создаю дату
function activate(context) {
    const terminal = vscode.window.createTerminal('Дата');
    terminal.show();
//создаю терминал 
    let disposable = vscode.commands.registerCommand('helloworld.helloWorld', () => {
        terminal.show();
        terminal.sendText(String(new Date().getFullYear())+":"+String(new Date().getMonth())+":"+String(new Date().getDate()));
        terminal.sendText(now);
        //текст который вывелдется в терминал при запуске
    });

    context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};
