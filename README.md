# Word Replacer Browser Extension

A lightweight browser extension to replace words or phrases on any webpage with custom text. Built for Chrome and Firefox using Manifest V3.

![Word Replacer Demo](https://via.placeholder.com/600x400?text=Demo+Screenshot)

---

## Features
- Replace any word or phrase on a webpage.
- Save replacements across browser sessions.
- Simple and intuitive UI.
- Open-source and privacy-focused.

---

## Installation
### Chrome
1. Download the latest release from [GitHub Releases](https://github.com/femirins/word-replacer-extension/releases).
2. Unzip the file.
3. Open Chrome and navigate to `chrome://extensions`.
4. Enable **Developer Mode** (toggle in the top-right corner).
5. Click **Load Unpacked** and select the unzipped folder.

### Firefox
1. Download the latest release from [GitHub Releases](https://github.com/femirins/word-replacer-extension/releases).
2. Unzip the file.
3. Open Firefox and navigate to `about:debugging`.
4. Click **This Firefox** in the left sidebar.
5. Click **Load Temporary Add-on** and select any file in the unzipped folder.

---

## Usage
1. Click the extension icon in the toolbar.
2. Enter the **original word/phrase** and the **replacement text**.
3. Click **Replace** to apply the changes to the current webpage.
4. Click **Clear** to remove all replacements and reload the page.

---

## Technical Architecture
The extension consists of three main components:
1. **Manifest (`manifest.json`)**: Defines the extension's metadata, permissions, and resources.
2. **Popup (`popup.html` + `popup.js`)**: Provides the UI for user input and communicates with the content script.
3. **Content Script (`content.js`)**: Dynamically replaces text on the webpage using the DOM API.

### Data Flow
1. User inputs original and replacement text in the popup.
2. Popup saves the data to `chrome.storage.sync`.
3. Popup sends a message to the content script to apply replacements.
4. Content script traverses the DOM and replaces text nodes.

---

## Development
### Prerequisites
- Node.js (for building, if applicable).
- Chrome or Firefox browser.

### Build
No build step is required. Load the extension directly from the `word-replacer-extension` folder.

### Testing
1. Load the extension in Chrome/Firefox.
2. Open a webpage (e.g., `https://example.com`).
3. Use the extension to replace text and verify functionality.

---

## License
This project is licensed under the **MIT License**. See [LICENSE](LICENSE) for details.

---

## Contributing
Contributions are welcome! Open an issue or submit a pull request on [GitHub](https://github.com/femirins/word-replacer-extension).