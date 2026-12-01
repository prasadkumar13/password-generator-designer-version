import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";

const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.<>?/";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260603_132049_036591b8-6e92-4760-b94c-a7ea6eef315c.mp4";

export default function Hero() {
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);
  const [presetMode, setPresetMode] = useState<"std" | "max">("std");

  const copyTimerRef = useRef<number | null>(null);

  const charset = useMemo(() => {
    let chars = LOWERCASE;
    if (includeUppercase) chars += UPPERCASE;
    if (includeNumbers) chars += NUMBERS;
    if (includeSymbols) chars += SYMBOLS;
    return chars;
  }, [includeUppercase, includeNumbers, includeSymbols]);

  const generatePassword = useCallback(
    (targetLength = length, activeCharset = charset) => {
      const randomValues = new Uint32Array(targetLength);
      crypto.getRandomValues(randomValues);

      let result = "";
      for (let i = 0; i < targetLength; i++) {
        result += activeCharset[randomValues[i] % activeCharset.length];
      }
      setPassword(result);
    },
    [length, charset]
  );

  useEffect(() => {
    generatePassword(length, charset);
  }, [length, charset, generatePassword]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    if (!password) return;
    setCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1000);

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(password);
        return;
      }
    } catch {
      // Fallback below
    }

    try {
      const input = document.getElementById("password-display") as HTMLInputElement | null;
      input?.select();
      document.execCommand("copy");
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  const togglePreset = () => {
    if (presetMode === "std") {
      setPresetMode("max");
      setLength(28);
      setIncludeUppercase(true);
      setIncludeNumbers(true);
      setIncludeSymbols(true);
    } else {
      setPresetMode("std");
      setLength(16);
    }
  };

  const entropyBits = Math.round(length * Math.log2(charset.length));
  const strengthLabel =
    entropyBits >= 96 ? "Fortress" : entropyBits >= 64 ? "Strong" : "Fair";

  return (
    <section
      id="generator"
      className="relative min-h-[110vh] sm:min-h-[140vh] w-full flex flex-col items-center justify-start overflow-hidden bg-bg-base"
    >
      {/* Background Video Container */}
      <div className="absolute top-[15vh] sm:top-[20vh] left-0 w-full h-[95vh] sm:h-[120vh] z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          src={VIDEO_URL}
          className="w-full h-full object-cover opacity-100"
        />
        {/* Gradient Mask */}
        <div className="absolute top-0 left-0 w-full h-24 sm:h-32 bg-gradient-to-b from-bg-base to-transparent" />
      </div>

      {/* Hero Content Alignment */}
      <div className="max-w-7xl w-full mx-auto px-8 md:px-16 lg:px-20 relative z-10 grid grid-cols-12 gap-x-4 md:gap-x-8 pt-28 md:pt-40">
        <div className="col-span-12 md:col-span-10 md:col-start-2">
          {/* Hero Header */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display text-3xl sm:text-5xl lg:text-[64px] font-medium tracking-[-0.03em] leading-[1.08]"
          >
            <span className="text-[#1a1a1a]">Keycraft: Security starts</span>{" "}
            <span className="text-[#8e8e8e]">with entropy</span>
            <br />
            <span className="text-[#8e8e8e]">and tools to protect</span>
            <br />
            <span className="text-[#8e8e8e]">your </span>
            <span
              className="w-[26px] md:w-[42px] lg:w-[62px] h-[18px] md:h-[26px] lg:h-[36px] border-[2px] border-[#1a1a1a] rounded-full inline-flex items-center justify-center align-middle mx-1"
              aria-hidden="true"
            >
              <span className="w-2 h-2 bg-[#1a1a1a] rounded-full" />
            </span>
            <span className="text-[#8e8e8e]"> digital identity.</span>
          </motion.h1>

          {/* Search-Pill Styled Password Capsule + Designer Controls */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-8 md:mt-10 max-w-xl"
          >
            {/* Password Capsule */}
            <div className="bg-white rounded-[6px] border border-black/[0.05] p-1 pl-4 flex items-center gap-2 shadow-sm">
              <input
                id="password-display"
                type="text"
                readOnly
                value={password}
                aria-label="Generated password"
                placeholder="Click generate..."
                className="w-full bg-transparent font-mono text-sm sm:text-base font-semibold text-[#1a1a1a] outline-none tracking-wide min-w-0"
              />

              <button
                type="button"
                id="copy-btn"
                onClick={handleCopy}
                className={`px-3 py-1.5 rounded-[4px] text-xs font-semibold transition-colors shrink-0 cursor-pointer ${
                  copied
                    ? "bg-brand-green text-black"
                    : "bg-zinc-100 text-zinc-800 hover:bg-zinc-200"
                }`}
              >
                {copied ? "Copied!" : "Copy"}
              </button>

              <button
                type="button"
                id="generate-btn"
                onClick={() => generatePassword(length, charset)}
                aria-label="Generate new password"
                title="Generate new password"
                className="bg-[#1a1a1a] text-white w-9 h-9 rounded-full relative flex items-center justify-center shrink-0 hover:bg-black transition-transform active:scale-95 cursor-pointer"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Glassmorphic Generator Controls */}
            <div
              id="controls"
              className="mt-3 bg-white/75 backdrop-blur-md rounded-[8px] border border-black/[0.05] p-4 shadow-sm space-y-4"
            >
              {/* Length Slider */}
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-zinc-600 mb-2">
                  <label htmlFor="length-slider">
                    length:{" "}
                    <span
                      id="length-value"
                      className="text-[#1a1a1a] font-semibold"
                    >
                      {length}
                    </span>{" "}
                    chars
                  </label>
                  <span
                    id="strength"
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/90 border border-black/[0.06] text-[11px] font-semibold text-[#1a1a1a]"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        entropyBits >= 64 ? "bg-brand-green" : "bg-amber-400"
                      }`}
                    />
                    {strengthLabel} · {entropyBits} bits
                  </span>
                </div>
                <input
                  id="length-slider"
                  type="range"
                  min={8}
                  max={32}
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  className="w-full accent-[#1a1a1a] cursor-pointer"
                />
              </div>

              {/* Character Set Checkboxes */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 border-t border-black/[0.05]">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-zinc-700 cursor-pointer select-none">
                  <input
                    id="include-uppercase"
                    type="checkbox"
                    checked={includeUppercase}
                    onChange={(e) => setIncludeUppercase(e.target.checked)}
                    className="w-3.5 h-3.5 accent-[#1a1a1a] rounded cursor-pointer"
                  />
                  <span>uppercase (A-Z)</span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-medium text-zinc-700 cursor-pointer select-none">
                  <input
                    id="include-numbers"
                    type="checkbox"
                    checked={includeNumbers}
                    onChange={(e) => setIncludeNumbers(e.target.checked)}
                    className="w-3.5 h-3.5 accent-[#1a1a1a] rounded cursor-pointer"
                  />
                  <span>numbers (0-9)</span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-medium text-zinc-700 cursor-pointer select-none">
                  <input
                    id="include-symbols"
                    type="checkbox"
                    checked={includeSymbols}
                    onChange={(e) => setIncludeSymbols(e.target.checked)}
                    className="w-3.5 h-3.5 accent-[#1a1a1a] rounded cursor-pointer"
                  />
                  <span>symbols (!@#$)</span>
                </label>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Architectural Edge Anchors */}
      <button
        type="button"
        onClick={togglePreset}
        title="Toggle 16-char standard / 28-char maximum entropy"
        className="hidden sm:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 bg-white/60 backdrop-blur-md border border-black/[0.08] rounded-full px-3.5 py-1.5 text-[11px] font-medium text-zinc-700 hover:text-[#1a1a1a] hover:bg-white/90 transition shadow-sm cursor-pointer"
      >
        {presetMode === "std" ? "16c — 28c" : "28c — 16c"}
      </button>

      <div className="absolute bottom-6 left-8 md:left-16 z-10 text-[11px] font-medium tracking-wide text-zinc-600">
        2026
      </div>

      <div className="absolute bottom-6 right-8 md:right-16 z-10 text-[11px] font-medium tracking-wide text-zinc-600 lowercase">
        password entropy tools
      </div>
    </section>
  );
}
