(function(){
  'use strict';
  window.addEventListener('DOMContentLoaded', function(){
    const appEl = document.getElementById('app');
    if (!appEl) return;

    const btn = document.createElement('button');
    btn.textContent = '📸';
    btn.title = 'Сохранить фото ёлки';
    btn.style.cssText = 'position:absolute; top:112px; left:12px; z-index:14; width:38px; height:38px; border-radius:50%; background:rgba(12,22,42,.78); backdrop-filter:blur(10px); -webkit-backdrop-filter:blur(10px); border:1px solid rgba(255,255,255,.12); color:#f2f6ff; font-size:16px; display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 4px 14px rgba(0,0,0,.5);';
    appEl.appendChild(btn);

    btn.addEventListener('click', function(){
      const scene = document.getElementById('scene');
      if (!scene) return;

      const tmpCanvas = document.createElement('canvas');
      tmpCanvas.width = scene.width;
      tmpCanvas.height = scene.height;
      const tCtx = tmpCanvas.getContext('2d');
      if (!tCtx) return;

      tCtx.drawImage(scene, 0, 0);

      const lblHeight = document.getElementById('lblHeight');
      const heightText = lblHeight ? lblHeight.textContent.trim() : '🌲 Ур.1 · 45 см';

      tCtx.save();
      tCtx.font = 'bold 16px -apple-system, sans-serif';
      tCtx.fillStyle = 'rgba(11, 20, 38, 0.85)';
      const padding = 16;
      const text1 = heightText;
      const text2 = '🎄 Ёлка 2027 · @elka_2027_bot';
      const w1 = tCtx.measureText(text1).width;
      const w2 = tCtx.measureText(text2).width;
      const boxW = Math.max(w1, w2) + padding * 2;
      const boxH = 58;
      const boxX = (tmpCanvas.width / (window.devicePixelRatio || 1) - boxW) / 2;
      const boxY = tmpCanvas.height / (window.devicePixelRatio || 1) - boxH - 24;

      tCtx.beginPath();
      if (tCtx.roundRect) {
        tCtx.roundRect(boxX, boxY, boxW, boxH, 12);
      } else {
        tCtx.rect(boxX, boxY, boxW, boxH);
      }
      tCtx.fillStyle = 'rgba(11, 20, 38, 0.82)';
      tCtx.fill();
      tCtx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      tCtx.lineWidth = 1;
      tCtx.stroke();

      tCtx.fillStyle = '#f8fafc';
      tCtx.font = 'bold 13px -apple-system, sans-serif';
      tCtx.fillText(text1, boxX + padding, boxY + 22);

      tCtx.fillStyle = '#fde047';
      tCtx.font = '11px -apple-system, sans-serif';
      tCtx.fillText(text2, boxX + padding, boxY + 42);
      tCtx.restore();

      tmpCanvas.toBlob(function(blob){
        if (!blob) return;
        const file = new File([blob], 'elka-2027.png', { type: 'image/png' });
        const shareData = { files: [file], title: 'Моя Ёлка 2027' };

        if (navigator.canShare && navigator.canShare(shareData)) {
          navigator.share(shareData).catch(function(err){
            if (err.name !== 'AbortError') console.error(err);
          });
        } else {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'elka-2027.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);

          if (typeof window.showToast === 'function') {
            window.showToast('📸 Фото ёлки сохранено!');
          }
        }
      }, 'image/png');
    });
  });
})();