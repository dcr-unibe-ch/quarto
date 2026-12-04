// Crops the built-in whitespace (white or transparent) off the left logo, so
// that its visible edges can be aligned with those of the DCR logo.
(function () {
  const src = document.currentScript.dataset.logo;
  const show = (url) =>
    document.documentElement.style.setProperty("--logo-left", `url("${url}")`);
  const img = new Image();

  img.onload = function () {
    // draw at 1000px on the longer side, so that small SVGs stay sharp
    const w0 = img.naturalWidth || 1000;
    const h0 = img.naturalHeight || 1000;
    const scale = 1000 / Math.max(w0, h0);
    const canvas = document.createElement("canvas");
    const w = (canvas.width = Math.max(1, Math.round(w0 * scale)));
    const h = (canvas.height = Math.max(1, Math.round(h0 * scale)));
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, w, h);

    // bounding box of all pixels that are neither transparent nor (near) white
    const px = ctx.getImageData(0, 0, w, h).data;
    const tol = 10;
    let left = w, top = h, right = -1, bottom = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = 4 * (y * w + x);
        if (px[i + 3] > tol && Math.min(px[i], px[i + 1], px[i + 2]) < 255 - tol) {
          left = Math.min(left, x);
          right = Math.max(right, x);
          top = Math.min(top, y);
          bottom = Math.max(bottom, y);
        }
      }
    }
    if (right < 0) return show(src); // e.g. an all-white logo: leave uncropped

    const crop = document.createElement("canvas");
    crop.width = right - left + 1;
    crop.height = bottom - top + 1;
    crop.getContext("2d").drawImage(canvas, left, top, crop.width, crop.height,
                                    0, 0, crop.width, crop.height);
    show(crop.toDataURL("image/png"));
  };
  img.onerror = () => console.warn("logo-left: could not load the image");
  img.src = src;
})();
