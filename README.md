# VS-Onkelos 🌐

VS-Onkelos is a smart, fast, and developer-friendly translation extension for Visual Studio Code. It allows you to translate code comments, variables, error messages, and standard text instantly, without ever leaving your editor.

## ✨ Features

* **Smart Code Parsing**: Built specifically for developers. It automatically splits `camelCase` and `snake_case` words, and intelligently strips out code syntax (brackets, operators) so the translation engine receives natural language.
* **The Clipboard Fallback Magic**: Want to translate an error from a Hover Widget or the Terminal? If no text is selected in the editor, VS-Onkelos automatically reads your clipboard!
* **Auto-Language Detection**: Recognizes the source language automatically.
* **Robust Network Handling**: Powered by `axios` for stable HTTP requests and parsing.

## 🚀 Installation & Usage

**Usage:**
1. Select any text, or copy an error message to your clipboard (`Ctrl+C`).
2. Right-click and choose **"Translate Selection / Clipboard"**, OR press `Ctrl+Shift+T` (`Cmd+Shift+T` on Mac).
3. The translation will appear in a discrete notification.

**Configuration:**
Change the target language in your VS Code Settings (`Ctrl+,` -> Search `VS-Onkelos`). Default is Hebrew (`he`).

## 🛠️ Local Development (For GitHub Contributors)

Want to contribute or run the extension locally?
1. Clone the repository.
2. Open the folder in VS Code.
3. Run `npm install` in the terminal to install dependencies.
4. Press `F5` to open a new VS Code window with the extension loaded in Debug mode.

## ⚠️ Security & Privacy Notice

**Data Privacy Warning:** This extension sends the text you select (or the contents of your clipboard) to Google Translate's public API. 
* **DO NOT** select, copy, or translate sensitive data such as Passwords, API Keys, or highly confidential proprietary source code.
* The translation request is processed externally. Be mindful of your organization's data security policies.