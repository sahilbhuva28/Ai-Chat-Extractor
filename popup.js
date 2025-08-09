document.addEventListener("DOMContentLoaded", function () {
  const extractBtn = document.getElementById("extractChat");
  const status = document.getElementById("status");

  // Extract and download current chat
  extractBtn.addEventListener("click", async () => {
    status.textContent = "Extracting...";
    status.className = "info";

    try {
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });

      chrome.tabs.sendMessage(tab.id, { action: "extractChat" }, (response) => {
        if (chrome.runtime.lastError) {
          status.textContent = "Error: Refresh the page and try again";
          status.className = "error";
          return;
        }

        if (response && response.messages.length > 0) {
          // Create text content
          let textContent = `AI Chat Conversation\n`;
          textContent += `URL: ${response.url}\n`;
          textContent += `Title: ${response.title}\n`;
          textContent += `Date: ${new Date(
            response.extractedAt
          ).toLocaleString()}\n`;
          textContent += `${"=".repeat(50)}\n\n`;

          response.messages.forEach((msg) => {
            textContent += `${msg.role.toUpperCase()}:\n`;
            textContent += `${msg.content}\n\n`;
            textContent += `${"-".repeat(30)}\n\n`;
          });

          // Create and download file
          const blob = new Blob([textContent], { type: "text/plain" });
          const url = URL.createObjectURL(blob);
          const filename = `chat-${new Date()
            .toISOString()
            .replace(/[:.]/g, "-")}.txt`;

          chrome.downloads.download(
            {
              url: url,
              filename: filename,
              saveAs: true, // <-- This will prompt the user to choose filename/location
            },
            () => {
              status.textContent = `Extracted ${response.messages.length} messages!`;
              status.className = "success";

              setTimeout(() => {
                status.textContent = "";
                status.className = "";
              }, 3000);
            }
          );
        } else {
          status.textContent = "No messages found";
          status.className = "error";
        }
      });
    } catch (error) {
      status.textContent = "Error: " + error.message;
      status.className = "error";
    }
  });
});
