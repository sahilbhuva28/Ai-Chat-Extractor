AI Chat Extractor is a Chrome extension that lets you quickly extract chat conversations from AI chat interfaces (like ChatGPT) and save them as text files. It works in temporary chats and regular chats, allowing you to keep a local copy. You can revisit the saved file after a long time, and it will contain the proper conversation data for future reference.

✨ Features


Extract Chat Messages – Captures both user and assistant messages directly from the webpage.


Works in Temporary & Regular Chats – Useful for one-time sessions or long-term conversations.


Duplicate Removal – Avoids saving repeated messages.


Download as TXT – Automatically formats and downloads the chat as a readable .txt file.


Metadata Included – Saves page title, URL, and extraction date.



📂 How It Works


Navigate to a Chat – Open any AI chat interface in your browser.


Click the Extension Icon – Opens the popup interface.


Press "Extract & Download Chat" – The extension gathers conversation data and prompts you to save it.


Open Later – Your saved file includes everything needed to recall the chat, even after weeks or months.



🛠 Installation (Developer Mode)


Download or clone this repository.


Open Chrome and go to chrome://extensions/.


Enable Developer mode (top right).


Click Load unpacked and select the project folder.


The AI Chat Extractor icon will appear in your extensions bar.



📜 Permissions


activeTab – Access the current tab’s DOM to extract messages.


storage – Store small settings if needed.


downloads – Save extracted conversations to your computer.



📄 File Overview


manifest.json – Extension configuration and permissions.


content.js – Runs on the webpage, extracts chat messages, removes duplicates, and sends data to the popup.


popup.html – The user interface of the extension.


popup.js – Handles UI actions, requests data from content.js, and triggers file downloads.


background.js – Handles background events (currently logs installation).



💡 Example Use Cases


Save a ChatGPT session for later analysis.


Keep AI-assisted brainstorming notes.


Document a long conversation before the tab closes.