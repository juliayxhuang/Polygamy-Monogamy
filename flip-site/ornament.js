/* The ornament that writes itself in on hover (monogamy side). A pen follows the middle of each piece; the two sides are the same pen path,
   one mirrored, so they write the same strokes at the same moment. The middle lines are worked out from the drawing in the page's idle time.
   Tokens, all TBD: ORN.ms, ORN.stagger, ORN.fillMs, ORN.leaveMs. */
(function () {
  var SHAPES = ["M323.175 44.512C326.813 44.512 329.706 45.7933 331.855 48.356C333.922 51.0013 334.955 54.556 334.955 59.02C334.955 65.964 332.971 72.9493 329.003 79.976C324.953 87.0853 319.869 92.9133 313.751 97.46C307.634 102.089 301.682 104.404 295.895 104.404C294.077 104.404 292.134 104.156 290.067 103.66C288.001 103.247 286.099 102.585 284.363 101.676L289.075 94.856C290.398 96.0133 292.093 96.9227 294.159 97.584C296.143 98.328 298.003 98.7 299.739 98.7C303.707 98.7 307.675 96.84 311.643 93.12C315.611 89.4 318.877 84.7293 321.439 79.108C324.002 73.5693 325.283 68.2373 325.283 63.112C325.283 60.2187 324.746 57.9453 323.671 56.292C322.514 54.6387 320.819 53.812 318.587 53.812C316.107 53.812 313.297 55.0107 310.155 57.408C307.014 59.888 303.914 63.1947 300.855 67.328C297.797 71.544 295.11 76.1733 292.795 81.216L290.191 79.728C293.333 72.4533 296.846 66.1707 300.731 60.88C304.534 55.672 308.378 51.6213 312.263 48.728C316.149 45.9173 319.786 44.512 323.175 44.512ZM295.027 20.456C297.921 20.456 300.318 21.2413 302.219 22.812C304.121 24.3827 305.071 26.6147 305.071 29.508C305.071 32.98 303.831 36.1627 301.351 39.056C298.789 41.9493 295.523 44.4707 291.555 46.62L292.795 44.76C295.937 44.8427 298.169 45.8347 299.491 47.736C300.731 49.72 300.938 52.3653 300.111 55.672L296.515 70.056L296.267 71.792L286.471 110.232L277.047 110.232L290.687 56.168C290.935 55.0107 290.935 54.1013 290.687 53.44C290.439 52.7787 289.778 52.448 288.703 52.448C287.215 52.448 285.479 53.1093 283.495 54.432C281.511 55.8373 279.693 57.8627 278.039 60.508L273.575 60.508C275.063 57.3667 276.882 54.6387 279.031 52.324C281.181 50.0093 283.619 48.0667 286.347 46.496C289.323 44.76 291.886 42.6107 294.035 40.048C296.185 37.4853 297.259 34.964 297.259 32.484C297.259 30.8307 296.805 29.508 295.895 28.516C294.903 27.524 293.498 27.028 291.679 27.028C290.357 27.028 289.034 27.3173 287.711 27.896C286.389 28.392 285.231 29.2187 284.239 30.376L280.271 30.376C282.007 27.152 284.157 24.7133 286.719 23.06C289.282 21.324 292.051 20.456 295.027 20.456Z", "M376.885 110.823C379.457 113.395 380.597 116.347 380.305 119.679C379.896 123.01 378.113 126.255 374.956 129.411C370.046 134.321 363.704 137.858 355.929 140.021C348.038 142.183 340.322 142.709 332.781 141.599C325.182 140.547 319.337 137.975 315.245 133.883C313.959 132.597 312.761 131.048 311.65 129.236C310.481 127.482 309.604 125.67 309.02 123.8L317.174 122.309C317.291 124.063 317.846 125.904 318.84 127.833C319.717 129.762 320.769 131.34 321.997 132.568C324.802 135.373 328.924 136.864 334.36 137.039C339.796 137.215 345.408 136.221 351.195 134.058C356.923 131.954 361.599 129.09 365.224 125.466C367.269 123.42 368.497 121.432 368.906 119.503C369.257 117.516 368.643 115.733 367.065 114.155C365.311 112.401 362.476 111.261 358.56 110.735C354.585 110.267 350.055 110.414 344.969 111.173C339.825 111.992 334.652 113.365 329.45 115.294L328.66 112.401C336.026 109.478 342.953 107.52 349.441 106.526C355.812 105.533 361.395 105.386 366.188 106.088C370.923 106.848 374.489 108.426 376.885 110.823ZM373.992 73.9089C376.038 75.9548 377.177 78.2053 377.411 80.6604C377.645 83.1155 376.739 85.3659 374.693 87.4118C372.238 89.8669 369.111 91.2406 365.311 91.5329C361.453 91.7667 357.361 91.2406 353.036 89.9546L355.228 89.5162C357.391 91.7959 358.268 94.0756 357.858 96.3553C357.332 98.635 355.608 100.652 352.685 102.405L339.971 110.034L338.568 111.086L304.46 131.34L297.797 124.676L345.671 96.0923C346.664 95.4493 347.307 94.8063 347.6 94.1633C347.892 93.5203 347.658 92.8189 346.898 92.0589C345.846 91.0068 344.151 90.2469 341.813 89.7792C339.416 89.3701 336.698 89.5162 333.658 90.2176L330.502 87.0611C333.775 85.892 336.99 85.249 340.147 85.1321C343.303 85.0152 346.401 85.3659 349.441 86.1843C352.773 87.0611 356.105 87.3534 359.437 87.0611C362.768 86.7689 365.311 85.7459 367.065 83.9923C368.234 82.8232 368.848 81.5664 368.906 80.222C368.906 78.8191 368.263 77.4746 366.977 76.1886C366.042 75.2534 364.902 74.5227 363.558 73.9966C362.272 73.4121 360.869 73.1783 359.349 73.2952L356.543 70.4894C360.05 69.4372 363.295 69.2326 366.276 69.8756C369.315 70.4601 371.887 71.8046 373.992 73.9089Z", "M393.428 131.82C391.966 130.358 390.622 128.722 389.394 126.91C388.108 125.156 387.144 123.548 386.501 122.087L395.97 117.352C396.321 119.924 396.993 122.35 397.987 124.63C398.922 126.851 400.238 128.809 401.933 130.505C404.212 132.784 406.843 133.953 409.824 134.012C412.747 134.129 416.313 133.135 420.521 131.031L489 96.3965C495.956 92.8308 502.62 91.4279 508.992 92.1878C515.422 93.0062 521.033 95.812 525.826 100.605C527.288 102.067 528.632 103.703 529.86 105.515C531.146 107.269 532.139 108.906 532.841 110.426L523.371 115.16C523.021 112.588 522.348 110.162 521.355 107.883C520.361 105.603 519.046 103.645 517.409 102.008C515.129 99.7284 512.499 98.5593 509.518 98.5009C506.595 98.384 503.029 99.3777 498.821 101.482L430.254 136.204C423.356 139.711 416.692 141.056 410.262 140.237C403.833 139.419 398.221 136.613 393.428 131.82ZM462.433 94.2045L491.981 123.753L485.493 126.208L456.821 97.5364L462.433 94.2045Z", "M220.142 44.512C216.505 44.512 213.611 45.7933 211.462 48.356C209.395 51.0013 208.362 54.556 208.362 59.02C208.362 65.964 210.346 72.9493 214.314 79.976C218.365 87.0853 223.449 92.9133 229.566 97.46C235.683 102.089 241.635 104.404 247.422 104.404C249.241 104.404 251.183 104.156 253.25 103.66C255.317 103.247 257.218 102.585 258.954 101.676L254.242 94.856C252.919 96.0133 251.225 96.9227 249.158 97.584C247.174 98.328 245.314 98.7 243.578 98.7C239.61 98.7 235.642 96.84 231.674 93.12C227.706 89.4 224.441 84.7293 221.878 79.108C219.315 73.5693 218.034 68.2373 218.034 63.112C218.034 60.2187 218.571 57.9453 219.646 56.292C220.803 54.6387 222.498 53.812 224.73 53.812C227.21 53.812 230.021 55.0107 233.162 57.408C236.303 59.888 239.403 63.1947 242.462 67.328C245.521 71.544 248.207 76.1733 250.522 81.216L253.126 79.728C249.985 72.4533 246.471 66.1707 242.586 60.88C238.783 55.672 234.939 51.6213 231.054 48.728C227.169 45.9173 223.531 44.512 220.142 44.512ZM248.29 20.456C245.397 20.456 242.999 21.2413 241.098 22.812C239.197 24.3827 238.246 26.6147 238.246 29.508C238.246 32.98 239.486 36.1627 241.966 39.056C244.529 41.9493 247.794 44.4707 251.762 46.62L250.522 44.76C247.381 44.8427 245.149 45.8347 243.826 47.736C242.586 49.72 242.379 52.3653 243.206 55.672L246.802 70.056L247.05 71.792L256.846 110.232L266.27 110.232L252.63 56.168C252.382 55.0107 252.382 54.1013 252.63 53.44C252.878 52.7787 253.539 52.448 254.614 52.448C256.102 52.448 257.838 53.1093 259.822 54.432C261.806 55.8373 263.625 57.8627 265.278 60.508L269.742 60.508C268.254 57.3667 266.435 54.6387 264.286 52.324C262.137 50.0093 259.698 48.0667 256.97 46.496C253.994 44.76 251.431 42.6107 249.282 40.048C247.133 37.4853 246.058 34.964 246.058 32.484C246.058 30.8307 246.513 29.508 247.422 28.516C248.414 27.524 249.819 27.028 251.638 27.028C252.961 27.028 254.283 27.3173 255.606 27.896C256.929 28.392 258.086 29.2187 259.078 30.376L263.046 30.376C261.31 27.152 259.161 24.7133 256.598 23.06C254.035 21.324 251.266 20.456 248.29 20.456Z", "M166.432 110.823C163.86 113.395 162.72 116.347 163.012 119.679C163.421 123.01 165.204 126.255 168.361 129.411C173.271 134.321 179.613 137.858 187.388 140.021C195.279 142.183 202.995 142.709 210.535 141.599C218.134 140.547 223.98 137.975 228.072 133.883C229.358 132.597 230.556 131.048 231.667 129.236C232.836 127.482 233.712 125.67 234.297 123.8L226.143 122.309C226.026 124.063 225.47 125.904 224.477 127.833C223.6 129.762 222.548 131.34 221.32 132.568C218.514 135.373 214.393 136.864 208.957 137.039C203.521 137.215 197.909 136.221 192.122 134.058C186.394 131.954 181.717 129.09 178.093 125.466C176.047 123.42 174.82 121.432 174.411 119.503C174.06 117.516 174.674 115.733 176.252 114.155C178.006 112.401 180.841 111.261 184.757 110.735C188.732 110.267 193.262 110.414 198.348 111.173C203.492 111.992 208.665 113.365 213.867 115.294L214.656 112.401C207.291 109.478 200.364 107.52 193.876 106.526C187.504 105.533 181.922 105.386 177.129 106.088C172.394 106.848 168.828 108.426 166.432 110.823ZM169.325 73.9089C167.279 75.9548 166.139 78.2053 165.906 80.6604C165.672 83.1155 166.578 85.3659 168.624 87.4118C171.079 89.8669 174.206 91.2406 178.006 91.5329C181.864 91.7667 185.955 91.2406 190.281 89.9546L188.089 89.5162C185.926 91.7959 185.049 94.0756 185.459 96.3553C185.985 98.635 187.709 100.652 190.632 102.405L203.346 110.034L204.748 111.086L238.856 131.34L245.52 124.676L197.646 96.0923C196.653 95.4493 196.01 94.8063 195.717 94.1633C195.425 93.5203 195.659 92.8189 196.419 92.0589C197.471 91.0068 199.166 90.2469 201.504 89.7792C203.901 89.3701 206.619 89.5162 209.659 90.2176L212.815 87.0611C209.542 85.892 206.327 85.249 203.17 85.1321C200.014 85.0152 196.916 85.3659 193.876 86.1843C190.544 87.0611 187.212 87.3534 183.88 87.0611C180.548 86.7689 178.006 85.7459 176.252 83.9923C175.083 82.8232 174.469 81.5664 174.411 80.222C174.411 78.8191 175.054 77.4746 176.34 76.1886C177.275 75.2534 178.415 74.5227 179.759 73.9966C181.045 73.4121 182.448 73.1783 183.968 73.2952L186.774 70.4894C183.267 69.4372 180.022 69.2326 177.041 69.8756C174.002 70.4601 171.43 71.8046 169.325 73.9089Z", "M149.89 131.82C151.351 130.358 152.696 128.722 153.923 126.91C155.209 125.156 156.174 123.548 156.817 122.087L147.347 117.352C146.996 119.924 146.324 122.35 145.331 124.63C144.395 126.851 143.08 128.809 141.385 130.505C139.105 132.784 136.475 133.953 133.494 134.012C130.571 134.129 127.005 133.135 122.796 131.031L54.3174 96.3965C47.3613 92.8308 40.6976 91.4279 34.3261 92.1878C27.8961 93.0062 22.2845 95.812 17.4912 100.605C16.0299 102.067 14.6855 103.703 13.4579 105.515C12.1719 107.269 11.1782 108.906 10.4768 110.426L19.9463 115.16C20.2971 112.588 20.9693 110.162 21.963 107.883C22.9567 105.603 24.2719 103.645 25.9087 102.008C28.1884 99.7284 30.8188 98.5593 33.8 98.5009C36.7227 98.384 40.2884 99.3777 44.4971 101.482L113.064 136.204C119.961 139.711 126.625 141.056 133.055 140.237C139.485 139.419 145.097 136.613 149.89 131.82ZM80.8848 94.2045L51.3362 123.753L57.8246 126.208L86.4964 97.5364L80.8848 94.2045Z"], AX = 272, OW = 544, OH = 216, KS = 1.5, PADU = 3;
  var ORN = { ms: 700, stagger: .7, fillMs: 120, leaveMs: 150 };
  var NS = "http://www.w3.org/2000/svg", still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var noHoverMQ = matchMedia("(max-width: 760px), (hover: none)"), P = null, defsSvg = null, uid = 0;

  function thin(img, W, H) {
    var changed = true, mark = [];
    while (changed) {
      changed = false;
      for (var step = 0; step < 2; step++) {
        mark.length = 0;
        for (var y = 1; y < H - 1; y++) for (var x = 1; x < W - 1; x++) {
          var i = y * W + x; if (!img[i]) continue;
          var p2 = img[i - W], p3 = img[i - W + 1], p4 = img[i + 1], p5 = img[i + W + 1], p6 = img[i + W], p7 = img[i + W - 1], p8 = img[i - 1], p9 = img[i - W - 1];
          var B = p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9; if (B < 2 || B > 6) continue;
          var A = (!p2 && p3) + (!p3 && p4) + (!p4 && p5) + (!p5 && p6) + (!p6 && p7) + (!p7 && p8) + (!p8 && p9) + (!p9 && p2); if (A !== 1) continue;
          if (step === 0) { if (p2 && p4 && p6) continue; if (p4 && p6 && p8) continue; } else { if (p2 && p4 && p8) continue; if (p2 && p6 && p8) continue; }
          mark.push(i);
        }
        for (var m = 0; m < mark.length; m++) img[mark[m]] = 0; if (mark.length) changed = true;
      }
    }
  }
  function prune(img, W, H, minLen) {
    var N = W * H, nb = [-W - 1, -W, -W + 1, -1, 1, W - 1, W, W + 1];
    function nbrs(i) { var r = []; for (var q = 0; q < 8; q++) { var j = i + nb[q]; if (j >= 0 && j < N && img[j]) r.push(j); } return r; }
    for (var i = 0; i < N; i++) {
      if (!img[i] || nbrs(i).length !== 1) continue;
      var chain = [i], prev = -1, cur = i, ok = false;
      while (chain.length <= minLen) { var n = nbrs(cur).filter(function (j) { return j !== prev && chain.indexOf(j) < 0; }); if (n.length === 0) break; if (n.length > 1 || nbrs(n[0]).length > 2) { ok = true; break; } prev = cur; cur = n[0]; chain.push(cur); }
      if (ok) chain.forEach(function (j) { img[j] = 0; });
    }
  }
  function skeleton(pc, K) {
    K = K || KS;
    var b = pc.b, W = Math.ceil((b.width + PADU * 2) * K), H = Math.ceil((b.height + PADU * 2) * K);
    var cv = document.createElement("canvas"); cv.width = W; cv.height = H; var cx = cv.getContext("2d");
    cx.setTransform(K, 0, 0, K, (PADU - b.x) * K, (PADU - b.y) * K); cx.fillStyle = "#000"; cx.fill(new Path2D(pc.d));
    var data = cx.getImageData(0, 0, W, H).data, img = new Uint8Array(W * H), mask = new Uint8Array(W * H), i;
    for (i = 0; i < W * H; i++) { img[i] = data[i * 4 + 3] > 127 ? 1 : 0; mask[i] = img[i]; }
    var dt = new Float32Array(W * H); for (i = 0; i < W * H; i++) dt[i] = mask[i] ? 1e6 : 0;
    var x, y, k;
    for (y = 1; y < H - 1; y++) for (x = 1; x < W - 1; x++) { k = y * W + x; if (!mask[k]) continue; dt[k] = Math.min(dt[k], dt[k - 1] + 1, dt[k - W] + 1, dt[k - W - 1] + 1.414, dt[k - W + 1] + 1.414); }
    for (y = H - 2; y > 0; y--) for (x = W - 2; x > 0; x--) { k = y * W + x; if (!mask[k]) continue; dt[k] = Math.min(dt[k], dt[k + 1] + 1, dt[k + W] + 1, dt[k + W + 1] + 1.414, dt[k + W - 1] + 1.414); }
    thin(img, W, H); prune(img, W, H, Math.round(5 * K));
    var mx = 0; for (i = 0; i < W * H; i++) if (img[i] && dt[i] > mx) mx = dt[i];
    return { img: img, W: W, H: H, half: mx / K, K: K };
  }
  function trace(pc, sk, axis) {
    var K = sk.K; axis = axis == null ? AX : axis;
    var img = sk.img, W = sk.W, H = sk.H, b = pc.b, N = W * H, vis = new Uint8Array(N), nb = [-W - 1, -W, -W + 1, -1, 1, W - 1, W, W + 1], d = "";
    function pt(i) { return { x: b.x - PADU + ((i % W) + .5) / K, y: b.y - PADU + (Math.floor(i / W) + .5) / K }; }
    function nbrs(i) { var r = []; for (var q = 0; q < 8; q++) { var j = i + nb[q]; if (j >= 0 && j < N && img[j]) r.push(j); } return r; }
    var all = []; for (var i = 0; i < N; i++) if (img[i]) all.push(i);
    function emit(seq) { var pts = []; for (var r = 0; r < seq.length; r += 2) pts.push(seq[r]); if (pts[pts.length - 1] !== seq[seq.length - 1]) pts.push(seq[seq.length - 1]); d += pts.map(function (i, k) { var p = pt(i); return (k === 0 ? "M" : "L") + p.x.toFixed(2) + " " + p.y.toFixed(2); }).join(" ") + " "; }
    while (true) {
      var rest = all.filter(function (i) { return img[i] && !vis[i]; }); if (!rest.length) break;
      var ends = rest.filter(function (i) { return nbrs(i).length <= 1; }), pool = ends.length ? ends : rest, start = pool[0], bk = 1e9;
      pool.forEach(function (i) { var kk = Math.abs(pt(i).x - axis); if (kk < bk) { bk = kk; start = i; } });   // begin at the end nearest the centre line
      var seq = [start], lastNew = 0, stack = [{ i: start, dx: 0, dy: 0, nb: null }]; vis[start] = 1;
      while (stack.length) {
        var f = stack[stack.length - 1];
        if (!f.nb) { f.nb = nbrs(f.i).filter(function (j) { return !vis[j]; }); var fx = f.i % W, fy = Math.floor(f.i / W); f.nb.sort(function (a, c) { function sc(j) { var dx = (j % W) - fx, dy = Math.floor(j / W) - fy, l = Math.hypot(dx, dy) || 1; return -(dx * f.dx + dy * f.dy) / l; } return sc(a) - sc(c); }); }
        var nx = null; while (f.nb.length) { var c = f.nb.shift(); if (!vis[c]) { nx = c; break; } }
        if (nx !== null) { vis[nx] = 1; var ddx = (nx % W) - (f.i % W), ddy = Math.floor(nx / W) - Math.floor(f.i / W), l = Math.hypot(ddx, ddy) || 1; seq.push(nx); lastNew = seq.length - 1; stack.push({ i: nx, dx: ddx / l, dy: ddy / l, nb: null }); }
        else { stack.pop(); if (stack.length) seq.push(stack[stack.length - 1].i); }
      }
      emit(seq.slice(0, lastNew + 1));
    }
    return d || "M0 0";
  }
  function prep() {
    if (P) return P;
    var tmp = document.createElementNS(NS, "svg"); tmp.setAttribute("viewBox", "0 0 " + OW + " " + OH); tmp.style.cssText = "position:absolute;visibility:hidden;width:0;height:0"; document.body.appendChild(tmp);
    var pcs = SHAPES.map(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); tmp.appendChild(p); var b = p.getBBox(); return { d: d, b: { x: b.x, y: b.y, width: b.width, height: b.height }, cx: b.x + b.width / 2, cy: b.y + b.height / 2 }; });
    document.body.removeChild(tmp);
    pcs.forEach(function (pc) { var best = null, bd = 1e9; pcs.forEach(function (o) { if (o === pc) return; var dd = Math.abs(o.cx - (2 * AX - pc.cx)) + Math.abs(o.cy - pc.cy); if (dd < bd) { bd = dd; best = o; } }); pc.partner = best; pc.lead = pc.cx >= AX; });
    var mx = Math.max.apply(null, pcs.map(function (p) { return Math.abs(p.cx - AX); })) || 1;
    pcs.forEach(function (pc) { pc.rank = Math.abs(pc.cx - AX) / mx; });
    pcs.forEach(function (pc) { if (pc.lead) { var sk = skeleton(pc); pc.pen = trace(pc, sk); pc.w = sk.half * 2 * 1.08 + .8; } });
    pcs.forEach(function (pc) { if (!pc.lead) { pc.pen = pc.partner.pen; pc.w = pc.partner.w; pc.mirror = true; pc.rank = pc.partner.rank; } });
    var lo = Math.min.apply(null, pcs.map(function (p) { return p.rank; })), hi = Math.max.apply(null, pcs.map(function (p) { return p.rank; }));
    pcs.forEach(function (pc) { pc.rank = (pc.rank - lo) / ((hi - lo) || 1); });
    defsSvg = document.createElementNS(NS, "svg"); defsSvg.setAttribute("width", "0"); defsSvg.setAttribute("height", "0"); defsSvg.style.cssText = "position:absolute";
    defsSvg.innerHTML = "<defs>" + pcs.map(function (pc, i) { return '<clipPath id="orn-cp' + i + '"><path d="' + pc.d + '"/></clipPath>'; }).join("") + "</defs>";
    document.body.appendChild(defsSvg);
    P = pcs; return P;
  }

  function build(where) {
    var pcs = prep(), svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + OW + " " + OH); svg.setAttribute("aria-hidden", "true"); svg.setAttribute("class", "orn orn-" + where); svg.style.opacity = "0";
    var pens = [], bases = [];
    pcs.forEach(function (pc, i) {
      var g = document.createElementNS(NS, "g"); g.setAttribute("clip-path", "url(#orn-cp" + i + ")");
      var pen = document.createElementNS(NS, "path"); pen.setAttribute("d", pc.pen); pen.setAttribute("fill", "none"); pen.setAttribute("stroke", "#000"); pen.setAttribute("stroke-width", pc.w); pen.setAttribute("stroke-linecap", "round"); pen.setAttribute("stroke-linejoin", "round"); pen.setAttribute("pathLength", "1"); pen.setAttribute("stroke-dasharray", "1 1"); pen.setAttribute("stroke-dashoffset", "1");
      if (pc.mirror) pen.setAttribute("transform", "translate(" + (2 * AX) + " 0) scale(-1 1)");
      g.appendChild(pen); svg.appendChild(g);
      var base = document.createElementNS(NS, "path"); base.setAttribute("d", pc.d); base.setAttribute("fill", "#000"); base.setAttribute("fill-opacity", "0"); svg.appendChild(base);
      pens.push(pen); bases.push(base);
    });
    return { svg: svg, pens: pens, bases: bases };
  }

  window.pmOrnament = {
    warm: function () { prep(); },
    /* keep the ornament showing (a finished choice) or let it go back to appearing on hover */
    pin: function (el, on) {
      var s = el.querySelector(":scope > .orn"); if (!s || !!el._ornPin === !!on) return;
      el._ornPin = !!on;
      [].forEach.call(s.querySelectorAll("path[fill='#000']"), function (b) { b.setAttribute("fill-opacity", on ? "1" : "0"); });
      s.style.transition = "none"; s.style.opacity = on ? "1" : "0";
    },
    attach: function (el, where) {
      var o = build(where || "above"), anims = [], timer = 0; el.appendChild(o.svg);
      var pieceDur = ORN.ms * .55;
      el.addEventListener("pointerenter", function () {
        if (el._ornPin || noHoverMQ.matches) return;
        clearTimeout(timer); anims.forEach(function (a) { a.cancel(); }); anims = [];
        o.svg.style.transition = "none"; o.svg.style.opacity = "1";
        if (still) { o.bases.forEach(function (b) { b.setAttribute("fill-opacity", "1"); }); return; }
        P.forEach(function (pc, i) {
          var delay = pc.rank * (ORN.ms - pieceDur) * ORN.stagger;
          anims.push(o.pens[i].animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: pieceDur, delay: delay, fill: "both", easing: "cubic-bezier(.37,0,.63,1)" }));
          anims.push(o.bases[i].animate([{ fillOpacity: 0 }, { fillOpacity: 1 }], { duration: ORN.fillMs, delay: delay + pieceDur, fill: "both" }));
        });
      });
      el.addEventListener("pointerleave", function () {
        if (el._ornPin) return;
        o.svg.style.transition = "opacity " + ORN.leaveMs + "ms linear"; o.svg.style.opacity = "0";
        timer = setTimeout(function () { anims.forEach(function (a) { a.cancel(); }); anims = []; o.bases.forEach(function (b) { b.setAttribute("fill-opacity", "0"); }); }, ORN.leaveMs + 20);
      });
      return o.svg;
    },
    /* the menu button's own drawing writes itself in: a pen follows the middle of each piece, then it fills */
    writeIcon: function (btn, shapes, vb, colour, img) {
      var o = null, anims = [], v = vb.split(" ").map(Number), axis = v[0] + v[2] / 2;
      function make() {
        var tmp = document.createElementNS(NS, "svg"); tmp.setAttribute("viewBox", vb); tmp.style.cssText = "position:absolute;visibility:hidden;width:0;height:0"; document.body.appendChild(tmp);
        var pcs = shapes.map(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); tmp.appendChild(p); var b = p.getBBox(); return { d: d, b: { x: b.x, y: b.y, width: b.width, height: b.height } }; });
        document.body.removeChild(tmp);
        var svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", vb); svg.setAttribute("aria-hidden", "true");
        svg.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;opacity:0;overflow:visible";
        var K = Math.max(3, 320 / v[2]), id = "icp" + (uid++), pens = [], bases = [], defs = "<defs>";
        // two mirror-image pieces are written as one: the left pen path is the right one flipped, so both sides write the same strokes at once
        var twin = null;
        if (pcs.length === 2) {
          var a = pcs[0], b = pcs[1], ac = a.b.x + a.b.width / 2, bc = b.b.x + b.b.width / 2;
          var close = function (x, y) { return Math.abs(x - y) <= 0.04 * Math.max(x, y); };
          if (close(a.b.width, b.b.width) && close(a.b.height, b.b.height) && Math.abs((ac + bc) / 2 - axis) < 0.04 * v[2] && Math.abs((a.b.y + a.b.height / 2) - (b.b.y + b.b.height / 2)) < 0.06 * v[3]) twin = ac >= bc ? [a, b] : [b, a];   // [lead, follower]
        }
        pcs.forEach(function (pc, i) {
          if (twin && pc === twin[1]) return;
          pc.sk = skeleton(pc, K); pc.pen = trace(pc, pc.sk, axis);
        });
        if (twin) { twin[1].sk = twin[0].sk; twin[1].pen = twin[0].pen; twin[1].mirror = true; }
        pcs.forEach(function (pc, i) { defs += '<clipPath id="' + id + i + '"><path d="' + pc.d + '"/></clipPath>'; });
        svg.innerHTML = defs + "</defs>";
        pcs.forEach(function (pc, i) {
          var g = document.createElementNS(NS, "g"); g.setAttribute("clip-path", "url(#" + id + i + ")");
          var pen = document.createElementNS(NS, "path"); pen.setAttribute("d", pc.pen); pen.setAttribute("fill", "none"); pen.setAttribute("stroke-width", pc.sk.half * 2 * 1.08 + .5); if (pc.mirror) pen.setAttribute("transform", "translate(" + (2 * axis) + " 0) scale(-1 1)"); pen.setAttribute("stroke-linecap", "round"); pen.setAttribute("stroke-linejoin", "round"); pen.setAttribute("pathLength", "1"); pen.setAttribute("stroke-dasharray", "1 1"); pen.setAttribute("stroke-dashoffset", "1");
          g.appendChild(pen); svg.appendChild(g);
          var base = document.createElementNS(NS, "path"); base.setAttribute("d", pc.d); base.setAttribute("fill-opacity", "0"); svg.appendChild(base);
          pens.push(pen); bases.push(base);
        });
        btn.appendChild(svg); return { svg: svg, pens: pens, bases: bases };
      }
      btn.addEventListener("pointerenter", function () {
        if (still || noHoverMQ.matches) return;
        if (!o) o = make();
        anims.forEach(function (a) { a.cancel(); }); anims = [];
        var col = colour(), dur = ORN.ms * .75;
        img.style.opacity = "0"; o.svg.style.opacity = "1";
        o.pens.forEach(function (pen, i) {
          pen.setAttribute("stroke", col); o.bases[i].setAttribute("fill", col);
          anims.push(pen.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: dur, fill: "both", easing: "cubic-bezier(.37,0,.63,1)" }));
          anims.push(o.bases[i].animate([{ fillOpacity: 0 }, { fillOpacity: 1 }], { duration: ORN.fillMs, delay: dur, fill: "both" }));
        });
      });
      btn.addEventListener("pointerleave", function () { if (!o) return; anims.forEach(function (a) { a.cancel(); }); anims = []; o.svg.style.opacity = "0"; img.style.opacity = ""; });
    }
  };
  setTimeout(function () { try { prep(); } catch (e) {} }, 900);
})();
