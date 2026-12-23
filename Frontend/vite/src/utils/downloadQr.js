function triggerDownload(url, filename) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function getSerializedSvg(containerEl) {
  const svg = containerEl?.querySelector("svg");
  if (!svg) return null;

  const clone = svg.cloneNode(true);
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");

  const serializer = new XMLSerializer();
  return serializer.serializeToString(clone);
}

export function downloadQrSvg(containerEl, filename = "shortly-qr.svg") {
  const svgData = getSerializedSvg(containerEl);
  if (!svgData) return false;

  const blob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  triggerDownload(url, filename);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}

export function downloadQrPng(
  containerEl,
  filename = "shortly-qr.png",
  size = 512
) {
  return new Promise((resolve) => {
    const svgData = getSerializedSvg(containerEl);
    if (!svgData) {
      resolve(false);
      return;
    }

    const blob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new Image();

    img.onload = () => {
      const padding = Math.round(size * 0.08);
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        resolve(false);
        return;
      }

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(img, padding, padding, size - padding * 2, size - padding * 2);

      URL.revokeObjectURL(url);

      const pngUrl = canvas.toDataURL("image/png");
      triggerDownload(pngUrl, filename);
      resolve(true);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(false);
    };

    img.src = url;
  });
}
