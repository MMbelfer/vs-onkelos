import * as vscode from 'vscode';
import axios from 'axios';
import { sanitizeTextForTranslation } from './utils'; 

export function activate(context: vscode.ExtensionContext) {
    let disposable = vscode.commands.registerCommand('vs-onkelos.translateSelection', async () => {
        let textToTranslate = '';
        const editor = vscode.window.activeTextEditor;

        if (editor) {
            textToTranslate = editor.document.getText(editor.selection).trim();
        }

        if (!textToTranslate || textToTranslate.length < 2) {
            textToTranslate = await vscode.env.clipboard.readText();
            textToTranslate = textToTranslate.trim();
        }
        
        if (!textToTranslate || textToTranslate.length < 2) {
            vscode.window.showWarningMessage('VS-Onkelos: Please select text or copy it (Ctrl+C) first.');
            return;
        }

        const cleanedText = sanitizeTextForTranslation(textToTranslate);
        if (cleanedText.length < 2) return;

        const config = vscode.workspace.getConfiguration('vs-onkelos');
        const targetLang = config.get<string>('targetLanguage') || 'he';

        try {
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(cleanedText)}`;
            const response = await axios.get(url);
            
            let translatedText = '';
            if (response.data && Array.isArray(response.data[0])) {
                response.data[0].forEach((seg: any) => {
                    if (seg && typeof seg[0] === 'string') {
                        translatedText += seg[0];
                    }
                });
            }

            if (translatedText) {
                vscode.window.showInformationMessage(`🌐 ${translatedText}`);
            }
        } catch (error) {
            vscode.window.showErrorMessage('VS-Onkelos: Translation failed. Check internet.');
        }
    });

    context.subscriptions.push(disposable);
}
export function deactivate() {}