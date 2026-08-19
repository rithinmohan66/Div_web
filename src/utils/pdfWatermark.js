// Native date formatting — avoids pulling in date-fns
function formatDateTime(date) {
  const d = date.getDate().toString().padStart(2, '0');
  const m = (date.getMonth() + 1).toString().padStart(2, '0');
  const y = date.getFullYear();
  const h = date.getHours().toString().padStart(2, '0');
  const min = date.getMinutes().toString().padStart(2, '0');
  return `${d}-${m}-${y} ${h}:${min}`;
}

async function getLocalIp() {
  // 1. Try to get IP from the server (reliable for private networks)
  const pathsToTry = ['./watermark/get_ip.php', 'watermark/get_ip.php', './watermark/get_ip.php'];
  
  for (const path of pathsToTry) {
    try {
      const response = await fetch(path, { signal: AbortSignal.timeout(2000) });
      if (response.ok) {
        const serverIp = await response.text();
        if (serverIp && serverIp.trim() !== 'UNKNOWN' && serverIp.trim() !== '') {
          return serverIp.trim();
        }
      }
    } catch (error) {
      console.warn(`Failed to fetch IP from ${path}:`, error);
    }
  }

  // 2. Fallback to WebRTC (less reliable in modern browsers)
  return new Promise((resolve) => {
    const pc = new RTCPeerConnection({ iceServers: [] });
    const noop = () => {};

    pc.createDataChannel('');
    pc.createOffer()
      .then((offer) => pc.setLocalDescription(offer))
      .catch(noop);

    const timeout = setTimeout(() => {
      pc.close();
      resolve('UNKNOWN_IP');
    }, 3000);

    pc.onicecandidate = (ice) => {
      if (!ice || !ice.candidate || !ice.candidate.candidate) return;

      const ipRegex = /([0-9]{1,3}(\.[0-9]{1,3}){3})/;
      const match = ipRegex.exec(ice.candidate.candidate);

      if (match) {
        const ip = match[1];
        if (
          ip.startsWith('10.') ||
          ip.startsWith('192.168.') ||
          ip.startsWith('172.') ||
          ip.startsWith('127.') // Added localhost just in case
        ) {
          clearTimeout(timeout);
          pc.close();
          resolve(ip);
        }
      }
    };
  });
}

async function openWatermarkedPdf(pdfUrl) {
  try {
    // pdf-lib loaded as global PDFLib (no-build mode)
    const { PDFDocument, rgb, degrees } = PDFLib;

    // 2. Fetch the original PDF
    const response = await fetch(pdfUrl);
    if (!response.ok) throw new Error("Failed to fetch PDF");
    const existingPdfBytes = await response.arrayBuffer();

    // 3. Fetch IP and get time
    const ip = await getLocalIp();
    const timeStr = formatDateTime(new Date());

    // 4. Load the PDFDocument
    const pdfDoc = await PDFDocument.load(existingPdfBytes);
    
    // 5. Draw a single diagonal watermark on every page
    const pages = pdfDoc.getPages();
    const watermarkText = `${ip}  |  ${timeStr}`;

    pages.forEach((page) => {
      const { width, height } = page.getSize();

      const fontSize = Math.min(width, height) * 0.035;
      const watermarkColor = rgb(220 / 255, 120 / 255, 120 / 255);

      page.drawText(watermarkText, {
        x: width * 0.38,
        y: height * 0.52,
        size: fontSize,
        color: watermarkColor,
        opacity: 0.12,
        rotate: degrees(45),
      });
    });

    // 5. Serialize the PDFDocument to bytes
    const pdfBytes = await pdfDoc.save();

    // 6. Create a Blob and open it in a new tab
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(blob);
    
    window.open(blobUrl, '_blank');
  } catch (error) {
    console.error('Failed to watermark PDF:', error);
    // Fallback: just open original if watermarking fails
    window.open(pdfUrl, '_blank');
  }
}
