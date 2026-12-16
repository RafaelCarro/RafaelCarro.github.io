/**
 * Dynamic native <canvas> Logic Analyzer Lateral Rails.
 * Renders multi-channel digital square-wave traces and hex address markers
 * along left and right desktop margins (>= 860px), adapting to Dark / Bright IBM VGA themes.
 */
(function initLogicAnalyzerRails() {
  const canvas = document.getElementById("automaton-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const RAIL_THEMES = {
    dark: {
      frame: "rgba(85, 255, 255, 0.18)",
      primary: "rgba(85, 255, 255, 0.5)",
      secondary: "rgba(255, 85, 85, 0.5)",
      text: "rgba(136, 136, 136, 0.65)"
    },
    bright: {
      frame: "rgba(0, 0, 170, 0.22)",
      primary: "rgba(0, 0, 170, 0.55)",
      secondary: "rgba(170, 0, 0, 0.5)",
      text: "rgba(68, 68, 68, 0.65)"
    }
  };

  let animationId = null;
  let tick = 0;

  function getActiveRailTheme() {
    const mode = document.documentElement.getAttribute("data-theme") === "bright" ? "bright" : "dark";
    return RAIL_THEMES[mode];
  }

  function resizeCanvas() {
    if (window.innerWidth < 860) {
      canvas.width = 0;
      canvas.height = 0;
      return false;
    }
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    return true;
  }

  function drawFrame() {
    const w = canvas.width;
    const h = canvas.height;
    if (w === 0 || h === 0) {
      animationId = null;
      return;
    }

    const theme = getActiveRailTheme();
    const scrollShift = window.scrollY * 0.35;
    const railWidth = 84;
    const leftX = 18;
    const rightX = w - 18 - railWidth;

    ctx.clearRect(0, 0, w, h);

    [leftX, rightX].forEach((baseX, sideIdx) => {
      ctx.strokeStyle = theme.frame;
      ctx.lineWidth = 1;
      ctx.strokeRect(baseX, 16, railWidth, h - 32);

      const channels = 3;
      const colStep = railWidth / (channels + 1);
      for (let c = 0; c < channels; c++) {
        const cx = baseX + colStep * (c + 1);
        const useSecondary = (c + sideIdx) % 2 === 1;
        ctx.strokeStyle = useSecondary ? theme.secondary : theme.primary;
        ctx.lineWidth = 1.5;
        ctx.beginPath();

        const segH = 18 + c * 6;
        let prevHigh = false;
        for (let y = 24; y < h - 24; y += segH) {
          const phase = Math.floor((y + scrollShift + tick * (0.4 + c * 0.25)) / segH);
          const high = ((phase * (c + 3) + sideIdx) % 3) === 0;
          const xOff = high ? 7 : -7;
          if (y === 24) {
            ctx.moveTo(cx + xOff, y);
          } else {
            if (high !== prevHigh) {
              ctx.lineTo(cx + xOff, y);
            }
            ctx.lineTo(cx + xOff, Math.min(y + segH, h - 24));
          }
          prevHigh = high;
        }
        ctx.stroke();
      }

      ctx.fillStyle = theme.text;
      ctx.font = "10px monospace";
      for (let y = 40; y < h - 30; y += 90) {
        const addr = ((y + Math.floor(scrollShift)) & 0xff).toString(16).toUpperCase().padStart(2, "0");
        ctx.fillText("0x" + addr, baseX + 6, y);
      }
    });

    tick += 1;
    animationId = requestAnimationFrame(drawFrame);
  }

  function startAnimation() {
    if (animationId !== null) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
    if (resizeCanvas()) {
      animationId = requestAnimationFrame(drawFrame);
    }
  }

  window.addEventListener("resize", startAnimation);
  window.addEventListener("themechange", () => {
    if (animationId === null) startAnimation();
  });

  startAnimation();
})();
