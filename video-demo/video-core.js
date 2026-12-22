/* =========================================================
   VIDEO CORE – phần dùng chung cho mọi trang video (không cần sửa)
   - Thu nhỏ khung .stage (W x H) cho vừa cửa sổ, không phóng to quá 1.
   - Dòng thời gian: các cảnh .scene[data-dur] chạy lần lượt, lặp lại; vào cảnh nào thì
     chạy lại MỌI hiệu ứng CSS trong cảnh đó từ đầu (cancel + play), cảnh đầu hiện ngay không mờ dần.
   - Nút "Quay & tải video": quay đúng khung .stage của tab này bằng MediaRecorder (MP4 nếu
     trình duyệt hỗ trợ, không thì WebM), đặt window.__videoBlob để scripts/render.js lấy về.
   - window.__video = { play, seek(giây), total }, window.__ready = true khi đã tải xong.
   Dùng:  VideoCore.init({ W, H, fileName, onScene(i, el), onFrame(i, t, T), segments: [giây,...] })
          (không truyền segments thì lấy từ các .scene[data-dur])
   ========================================================= */
window.VideoCore = (() => {
  const $ = (s, r = document) => r.querySelector(s);

  function init(opt) {
    const { W, H, fileName = 'video', onScene = () => {}, onFrame = () => {}, onReset = () => {}, waitFor = [] } = opt;
    const stage = $('#stage'), viewport = $('#viewport');
    const scenes = [...document.querySelectorAll('#stage .scene[data-dur]')];
    const durs = opt.segments || scenes.map((s) => parseFloat(s.dataset.dur));
    const total = durs.reduce((a, b) => a + b, 0);
    const starts = durs.map((_, i) => durs.slice(0, i).reduce((a, b) => a + b, 0));

    function fit() {
      const s = Math.min(1, innerWidth / W, innerHeight / H);
      stage.style.transform = `scale(${s})`;
      viewport.style.width = W * s + 'px';
      viewport.style.height = H * s + 'px';
    }
    addEventListener('resize', fit); fit();

    // thanh tiến trình kiểu Story (nếu trang có #progress)
    const prog = $('#progress');
    if (prog) prog.innerHTML = durs.map(() => '<span><i></i></span>').join('');
    const bars = prog ? [...prog.querySelectorAll('i')] : [];

    let t0 = 0, current = -1, raf = 0, onEnd = null, loop = true;

    function show(i) {
      scenes.forEach((s, j) => {
        // hiệu ứng lặp vô hạn (xoay, nhấp nháy) cứ để chạy; còn lại chạy lại từ đầu
        const anims = s.getAnimations({ subtree: true }).filter((a) => a.effect?.target !== s);
        s.classList.toggle('instant', i === 0);
        if (j === i) { anims.forEach((a) => { a.cancel(); a.play(); }); s.classList.add('on'); }
        else { s.classList.remove('on'); anims.forEach((a) => a.pause()); }
      });
      current = i;
      try { onScene(i, scenes[i]); } catch (e) { console.warn(e); }
    }

    function tick(now) {
      let T = (now - t0) / 1000;
      if (T >= total) {
        if (onEnd) { const f = onEnd; onEnd = null; f(); }
        if (!loop) { bars.forEach((b) => (b.style.transform = 'scaleX(1)')); return; }
        t0 = now; T = 0; current = -1; onReset();
      }
      const i = starts.findLastIndex((s) => T >= s);
      if (i !== current) show(i);
      const t = T - starts[i];
      bars.forEach((b, j) => (b.style.transform = `scaleX(${j < i ? 1 : j > i ? 0 : t / durs[i]})`));
      try { onFrame(i, t, T); } catch (e) { console.warn(e); }
      raf = requestAnimationFrame(tick);
    }
    function play() { cancelAnimationFrame(raf); current = -1; onReset(); t0 = performance.now(); raf = requestAnimationFrame(tick); }
    const seek = (sec) => { current = -1; onReset(); t0 = performance.now() - sec * 1000; };

    /* ---- Quay video ---- */
    const status = $('#status'), btnRec = $('#btnRec');
    const say = (m) => { if (status) status.textContent = m; };
    async function record() {
      if (!navigator.mediaDevices?.getDisplayMedia) { say('Trình duyệt này không quay được. Dùng Chrome hoặc Edge.'); return; }
      btnRec.disabled = true;
      let stream;
      try { stream = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 30 }, audio: false, preferCurrentTab: true, selfBrowserSurface: 'include' }); }
      catch (e) { say('Đã huỷ quay.'); btnRec.disabled = false; return; }
      const [track] = stream.getVideoTracks();
      document.body.classList.add('rec'); fit();
      if (window.CropTarget && track.cropTo) { try { await track.cropTo(await CropTarget.fromElement(stage)); } catch (e) {} }
      const types = ['video/mp4;codecs=avc1.640028', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'];
      const mime = types.find((m) => MediaRecorder.isTypeSupported(m));
      const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 14e6 });
      const chunks = [];
      rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      const stopped = new Promise((r) => (rec.onstop = r));
      await new Promise((r) => setTimeout(r, 600)); // chờ trình duyệt bỏ khung "đang chia sẻ"
      rec.start(500);
      loop = false;
      onEnd = () => setTimeout(() => rec.stop(), 400);
      play();
      await stopped;
      stream.getTracks().forEach((t) => t.stop());
      const blob = new Blob(chunks, { type: mime.split(';')[0] });
      window.__videoBlob = blob;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = fileName + '.' + (mime.includes('mp4') ? 'mp4' : 'webm');
      a.click();
      document.body.classList.remove('rec'); fit();
      loop = true; play();
      btnRec.disabled = false;
      say('Xong! Đã tải ' + a.download);
    }
    btnRec?.addEventListener('click', record);
    $('#btnPlay')?.addEventListener('click', play);
    $('#btnClean')?.addEventListener('click', () => { document.body.classList.add('clean'); fit(); });
    addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 'h') { document.body.classList.toggle('clean'); fit(); } });
    if (new URLSearchParams(location.search).has('clean')) document.body.classList.add('clean');
    window.__video = { play, seek, total };

    // chờ font, ảnh, khung trang tải xong rồi mới chạy
    const frames = [...document.querySelectorAll('#stage iframe')];
    const imgs = [...document.querySelectorAll('#stage img')];
    Promise.all([
      document.fonts ? document.fonts.ready : 0,
      ...imgs.map((im) => (im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; setTimeout(r, 6000); }))),
      ...frames.map((f) => new Promise((r) => { f.addEventListener('load', r, { once: true }); setTimeout(r, 6000); })),
      ...waitFor,
    ]).then(() => setTimeout(() => { opt.onReady?.(); window.__ready = true; play(); }, 400));

    return { play, seek, total, fit };
  }

  /* ---- Tiện ích cho kịch bản ---- */
  const ease = (p) => (p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, p) => a + (b - a) * p;
  // cuộn tức thì (bỏ qua scroll-behavior: smooth của trang, nếu không trang sẽ trôi lệch)
  const scrollTo = (w, y) => w.scrollTo({ top: y, behavior: 'instant' });

  return { init, ease, clamp, lerp, scrollTo };
})();
