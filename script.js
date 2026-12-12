function showBlueBanScreen() {
  if (document.getElementById("tho-murka-ban-overlay")) return;

  const style = document.createElement("style");
  style.id = "tho-murka-ban-style";
  style.textContent = `
    @keyframes thoMurkaBlueShift {
      0% {
        background-position: 0% 50%;
      }
      50% {
        background-position: 100% 50%;
      }
      100% {
        background-position: 0% 50%;
      }
    }

    #tho-murka-ban-overlay {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      z-index: 2147483647;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      box-sizing: border-box;
      text-align: center;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: linear-gradient(
        135deg,
        #020024 0%,
        #090979 18%,
        #0052d4 36%,
        #0099ff 54%,
        #00d4ff 72%,
        #1e3c72 88%,
        #041e42 100%
      );
      background-size: 400% 400%;
      animation: thoMurkaBlueShift 9s ease infinite;
      user-select: none;
    }

    #tho-murka-ban-text {
      color: #ffffff;
      font-size: clamp(2rem, 6vw, 5rem);
      font-weight: 800;
      letter-spacing: 0.03em;
      line-height: 1.2;
      text-shadow: 0 6px 28px rgba(0, 15, 50, 0.55);
      margin: 0;
    }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.id = "tho-murka-ban-overlay";

  const message = document.createElement("div");
  message.id = "tho-murka-ban-text";
  message.textContent = "You Got Banned By Tho & Murka";

  overlay.appendChild(message);
  document.body.appendChild(overlay);
}

showBlueBanScreen();
