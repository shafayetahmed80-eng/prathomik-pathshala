import type { SlideDeck } from "@/data/slidesTypes";

export function downloadOfflineSlideDeckHtml(activeDeck: SlideDeck): void {
    const deckData = JSON.stringify(activeDeck, null, 2);
    const htmlTemplate = `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${activeDeck.grade} - ${activeDeck.lesson} (আন্তর্জাতিক অফলাইন স্লাইড)</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    @media print {
      .no-print { display: none !important; }
      body { background: white !important; }
      .slide-page { page-break-after: always; height: auto !important; }
    }
    @keyframes pulseSlow {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.08); opacity: 0.9; }
    }
    .animate-pulse-slow {
      animation: pulseSlow 4s infinite ease-in-out;
    }
  </style>
</head>
<body class="bg-gradient-to-b from-purple-50 via-white to-sky-50 text-slate-900 min-h-screen flex flex-col font-sans antialiased">
  <div id="deck-container" class="flex-1 flex flex-col h-[100dvh] overflow-hidden">
    <!-- Tier 1: Clean Top Command Header -->
    <header class="px-4 sm:px-6 py-3 bg-white/95 border-b border-purple-100 flex flex-col sm:flex-row sm:items-center justify-between no-print shrink-0 shadow-xs gap-2">
      <div class="flex items-start sm:items-center gap-3 min-w-0">
        <span class="text-2xl p-1.5 bg-purple-100 rounded-xl shrink-0">📽️</span>
        <div class="min-w-0 space-y-0.5">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="text-xs px-2.5 py-0.5 rounded-full font-bold bg-sky-100 text-sky-800 border border-sky-200">${activeDeck.unit}</span>
            <span class="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">${activeDeck.grade}</span>
          </div>
          <h1 class="text-xs sm:text-base font-black text-slate-900 leading-snug break-words">${activeDeck.lesson}</h1>
        </div>
      </div>
      <div class="flex items-center gap-2 self-end sm:self-auto shrink-0">
        <button id="notes-btn" type="button" onclick="toggleNotes()" class="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#EEF8F3] text-[#00563F] border border-[#CBE5D8] hover:bg-[#DCF2E7] whitespace-nowrap">
          👩‍🏫 শিক্ষক সহায়িকা
        </button>
        <button type="button" onclick="window.print()" class="p-2 rounded-xl bg-white text-slate-700 hover:bg-slate-100 border border-[#D5DCE4]" title="প্রিন্ট করো">
          🖨️
        </button>
      </div>
    </header>

    <!-- Tier 2: Dedicated Audio & Phonics Teaching Ribbon -->
    <nav aria-label="উচ্চারণ ও ফোনেটিক্স কন্ট্রোল বার" class="px-6 py-2.5 bg-white border-b border-slate-200 flex items-center justify-between gap-3 flex-wrap no-print shadow-2xs">
      <div class="flex items-center gap-2 flex-wrap">
        <button id="audio-play-btn" type="button" onclick="speakSlide()" class="px-3.5 py-1.5 rounded-xl bg-[#006A4E] text-white hover:bg-[#005C44] font-semibold text-xs flex items-center gap-1.5 shadow-xs whitespace-nowrap" title="শব্দ ধরে ধরে পাঠ শোনো">
          🔊 <span id="audio-btn-text">পাঠ শোনো</span>
        </button>
        <button id="accent-btn" type="button" onclick="toggleAccent()" class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#EEF8F3] text-[#00563F] border border-[#CBE5D8] shadow-2xs whitespace-nowrap">
          🇧🇩 দেশীয় উচ্চারণ
        </button>
        <!-- Offline Speed Controls: 0.25x, 0.5x, 0.7x, 0.85x -->
        <div class="flex items-center p-0.5 bg-slate-100 rounded-full border border-slate-200">
          <span class="text-[10px] font-semibold text-slate-500 px-2">গতি:</span>
          <button id="spd-btn-025" type="button" onclick="setSpeed(0.25)" class="px-2.5 py-0.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900" title="খুব ধীর গতি (সিলেবল ড্রিল)">🐢 ০.২৫x</button>
          <button id="spd-btn-05" type="button" onclick="setSpeed(0.5)" class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#006A4E] text-white shadow-2xs" title="ধীর ও স্পষ্ট গতি">০.৫x</button>
          <button id="spd-btn-07" type="button" onclick="setSpeed(0.7)" class="px-2.5 py-0.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900" title="মাঝারি গতি">০.৭x</button>
          <button id="spd-btn-085" type="button" onclick="setSpeed(0.85)" class="px-2.5 py-0.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900" title="স্বাভাবিক গতি">স্বাভাবিক</button>
        </div>
      </div>
      <div class="text-xs font-bold text-slate-500">
        🔊 যেকোনো শব্দে ক্লিক করে উচ্চারণ শুনুন
      </div>
    </nav>

    <!-- Slide Content -->
    <main class="flex-1 flex flex-col justify-between p-6 sm:p-10 bg-slate-50/50 overflow-y-auto">
      <div class="max-w-4xl mx-auto w-full space-y-6">
        <div class="flex items-center justify-between">
          <span id="slide-phase" class="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-900 border border-purple-200"></span>
          <span id="slide-num" class="text-xs font-bold text-slate-500"></span>
        </div>

        <div class="flex items-center justify-between gap-4">
          <div>
            <h2 id="slide-title" class="text-3xl sm:text-4xl font-black text-slate-900"></h2>
            <p id="slide-sub" class="text-slate-600 font-semibold mt-1"></p>
          </div>
          <div id="slide-emoji" class="text-6xl p-3 bg-white rounded-3xl border border-slate-200 shadow-xs shrink-0"></div>
        </div>

        <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <div id="slide-sentences" class="space-y-2 text-xl font-bold text-slate-800"></div>
          <div id="slide-dialogue" class="space-y-2"></div>
          <div id="slide-vocab" class="pt-2"></div>
          <div id="slide-bangla-box" class="pt-3 border-t border-slate-100 text-sm text-slate-600 font-medium">
            <strong>বাংলা ভাবার্থ:</strong> <span id="slide-bangla"></span>
          </div>
        </div>

        <div id="teacher-notes-box" class="p-4 rounded-2xl bg-purple-50/90 border border-purple-200 text-purple-950 text-xs sm:text-sm">
          <strong class="block text-purple-800 font-bold mb-1">👩‍🏫 এনসিটিবি শিক্ষক সহায়িকা নির্দেশনা:</strong>
          <p id="slide-notes"></p>
        </div>
      </div>

      <!-- Controls -->
      <footer class="max-w-4xl mx-auto w-full pt-6 mt-4 border-t border-slate-200 flex items-center justify-between gap-4 no-print shrink-0">
        <button type="button" onclick="prevSlide()" class="px-5 py-2.5 rounded-xl border border-[#D5DCE4] bg-white text-[#0F172A] font-semibold text-sm hover:bg-slate-50 shadow-xs">
          ◀ পূর্ববর্তী স্লাইড
        </button>
        <div id="dots-container" class="flex items-center gap-1.5"></div>
        <button type="button" onclick="nextSlide()" class="px-5 py-2.5 rounded-xl bg-[#0F172A] text-white font-semibold text-sm hover:bg-[#1E293B] shadow-xs">
          পরবর্তী স্লাইড ▶
        </button>
      </footer>
    </main>
  </div>

  <script>
    const deck = ${deckData};
    let currentIdx = 0;
    let showNotes = true;
    let accentMode = 'bd';
    let speechSpeed = 0.5;
    let isSpeaking = false;

    function getWordIndexAtChar(text, charIndex) {
      let charCount = 0;
      const words = text.split(' ');
      for (let i = 0; i < words.length; i++) {
        const len = words[i].length;
        if (charIndex >= charCount && charIndex <= charCount + len) {
          return i;
        }
        charCount += len + 1;
      }
      return Math.max(0, words.length - 1);
    }

    function renderSlide() {
      const slide = deck.slides[currentIdx];
      document.getElementById('slide-phase').innerText = slide.phase + ' (' + slide.duration + ')';
      document.getElementById('slide-num').innerText = 'স্লাইড ' + (currentIdx + 1) + ' / ' + deck.slides.length;
      document.getElementById('slide-title').innerText = slide.title;
      document.getElementById('slide-sub').innerText = slide.subtitle;
      document.getElementById('slide-emoji').innerText = slide.imageEmoji;
      const banglaBox = document.getElementById('slide-bangla-box');
      if (slide.content.banglaExplanation) {
        document.getElementById('slide-bangla').innerText = slide.content.banglaExplanation;
        if (banglaBox) banglaBox.style.display = 'block';
      } else {
        if (banglaBox) banglaBox.style.display = 'none';
      }
      document.getElementById('slide-notes').innerText = slide.teacherNotes;

      // Sentences with interactive clickable words & karaoke span IDs
      const sentContainer = document.getElementById('slide-sentences');
      sentContainer.innerHTML = slide.content.englishText.map((s, sIdx) => {
        const words = s.split(' ').map((w, wIdx) => 
          \`<span id="sent-\${sIdx}-word-\${wIdx}" onclick="speakWord('\${w.replace(/[.,/#!$%^&*;:{}=\-_\\\`~()?"']/g, '')}')" class="offline-word cursor-pointer px-1 py-0.5 rounded-lg transition-all duration-150 hover:bg-slate-100 hover:text-emerald-700" title="উচ্চারণ শোনো">\${w}</span>\`
        ).join(' ');

        return \`
          <div class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-colors">
            <button type="button" onclick="speakSentence(\${sIdx})" class="mt-0.5 p-1 rounded-lg text-slate-400 hover:text-purple-600 hover:bg-purple-50 shrink-0" title="এই বাক্যটি শোনো">
              🔊
            </button>
            <p class="flex-1 flex flex-wrap gap-x-1.5 gap-y-1 text-slate-800">\${words}</p>
          </div>
        \`;
      }).join('');

      // Dialogue with team styling
      const diaContainer = document.getElementById('slide-dialogue');
      if (slide.content.dialogue && slide.content.dialogue.length) {
        const primarySpeaker = slide.content.dialogue[0].speaker;
        diaContainer.innerHTML = slide.content.dialogue.map((d, dIdx) => {
          const diaWords = d.text.split(' ').map((w, wIdx) => 
            \`<span id="dia-\${dIdx}-word-\${wIdx}" onclick="speakWord('\${w.replace(/[.,/#!$%^&*;:{}=\-_\\\`~()?"']/g, '')}')" class="offline-word cursor-pointer px-1 py-0.5 rounded transition-all duration-150" title="উচ্চারণ শোনো">\${w}</span>\`
          ).join(' ');

          return \`
            <div class="p-3.5 rounded-2xl border \${d.speaker === primarySpeaker ? 'bg-amber-50 border-amber-200 text-amber-950' : 'bg-sky-50 border-sky-200 text-sky-950'} flex items-start gap-3">
              <span class="text-3xl p-1 bg-white rounded-xl shadow-2xs">\${d.avatar}</span>
              <div>
                <strong class="text-xs uppercase tracking-wider \${d.speaker === primarySpeaker ? 'text-amber-800' : 'text-sky-800'}">\${d.speaker} (\${d.team}):</strong>
                <p class="text-base font-bold italic mt-1 flex flex-wrap gap-x-1 gap-y-1">\${diaWords}</p>
              </div>
            </div>
          \`;
        }).join('');
      } else {
        diaContainer.innerHTML = '';
      }

      // Vocab
      const vocabContainer = document.getElementById('slide-vocab');
      if (slide.content.vocabulary && slide.content.vocabulary.length) {
        vocabContainer.innerHTML = '<p class="text-xs uppercase tracking-wider text-slate-500 font-bold mb-2">শব্দভাণ্ডার ও সিলেবল ভাঙন (ক্লিক করে শুনুন):</p><div class="grid grid-cols-2 sm:grid-cols-3 gap-2">' +
          slide.content.vocabulary.map(v => \`
            <div onclick="speakWord('\${v.word}')" class="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 cursor-pointer transition-all">
              <div class="flex justify-between items-center"><strong class="text-emerald-800 text-sm">\${v.icon} \${v.word}</strong><span class="text-[10px] text-slate-400 font-mono">\${v.phonetic}</span></div>
              <span class="text-[11px] text-purple-700 font-semibold block mt-0.5">\${v.syllables.join(' • ')}</span>
              <span class="text-xs text-slate-600 mt-0.5 block">\${v.meaning}</span>
            </div>
          \`).join('') + '</div>';
      } else {
        vocabContainer.innerHTML = '';
      }

      // Dots
      const dotsContainer = document.getElementById('dots-container');
      dotsContainer.innerHTML = deck.slides.map((_, i) => \`
        <button type="button" aria-label="স্লাইড \${i + 1}" onclick="gotoSlide(\${i})" class="h-3.5 p-1 rounded-full transition-all flex items-center justify-center \${i === currentIdx ? 'w-7 bg-purple-600' : 'w-3.5 bg-slate-300 hover:bg-slate-400'}"></button>
      \`).join('');
    }

    function clearWordHighlights() {
      document.querySelectorAll('.offline-word').forEach(el => {
        el.className = 'offline-word cursor-pointer px-1 py-0.5 rounded-lg transition-all duration-150 hover:bg-slate-100 hover:text-emerald-700';
      });
    }

    function highlightWord(elementId) {
      clearWordHighlights();
      const el = document.getElementById(elementId);
      if (el) {
        el.className = 'offline-word cursor-pointer px-1.5 py-0.5 rounded-lg bg-amber-300 text-amber-950 font-black scale-110 shadow-sm ring-2 ring-amber-400 border border-amber-400';
      }
    }

    function setSpeed(spd) {
      speechSpeed = spd;
      [0.25, 0.5, 0.7, 0.85].forEach(val => {
        const id = 'spd-btn-' + (val === 0.25 ? '025' : val === 0.5 ? '05' : val === 0.7 ? '07' : '085');
        const btn = document.getElementById(id);
        if (btn) {
          if (val === spd) {
            btn.className = 'px-2 py-1 rounded-lg text-xs font-bold bg-purple-600 text-white shadow-2xs';
          } else {
            btn.className = 'px-2 py-1 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900';
          }
        }
      });
    }

    function toggleAccent() {
      accentMode = accentMode === 'bd' ? 'intl' : 'bd';
      const btn = document.getElementById('accent-btn');
      btn.innerText = accentMode === 'bd' ? '🇧🇩 দেশীয় উচ্চারণ' : '🌐 আন্তর্জাতিক এক্সেন্ট';
      btn.className = accentMode === 'bd' 
        ? 'px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-300 shadow-2xs' 
        : 'px-3 py-1.5 rounded-xl text-xs font-bold bg-sky-50 text-sky-800 border border-sky-300 shadow-2xs';
    }

    function toggleNotes() {
      showNotes = !showNotes;
      document.getElementById('teacher-notes-box').style.display = showNotes ? 'block' : 'none';
      document.getElementById('notes-btn').classList.toggle('opacity-50', !showNotes);
    }

    function getSafeRate(rate) {
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      return isMobile ? Math.max(0.5, rate) : rate;
    }

    function speakWord(word) {
      if (!('speechSynthesis' in window)) return;
      try { window.speechSynthesis.cancel(); } catch(e) {}
      clearWordHighlights();

      const utterance = new SpeechSynthesisUtterance(word);
      const voices = window.speechSynthesis.getVoices() || [];
      const safeSpeed = getSafeRate(speechSpeed);

      if (accentMode === 'bd') {
        const bdVoice = voices.find(v => v.lang.includes('en-IN') || v.name.includes('India')) || voices.find(v => v.lang.startsWith('en')) || voices[0];
        if (bdVoice) { utterance.voice = bdVoice; utterance.lang = bdVoice.lang; }
        else { utterance.lang = 'en-IN'; }
        utterance.rate = safeSpeed;
        utterance.pitch = 1.05;
      } else {
        const intlVoice = voices.find(v => v.lang.includes('en-US') || v.lang.includes('en-GB')) || voices.find(v => v.lang.startsWith('en')) || voices[0];
        if (intlVoice) { utterance.voice = intlVoice; utterance.lang = intlVoice.lang; }
        else { utterance.lang = 'en-US'; }
        utterance.rate = safeSpeed;
        utterance.pitch = 1.0;
      }

      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.speak(utterance);
    }

    function speakSentence(sIdx, onDone) {
      if (!('speechSynthesis' in window)) return;
      try { window.speechSynthesis.cancel(); } catch(e) {}

      const sentenceText = deck.slides[currentIdx].content.englishText[sIdx];
      const utterance = new SpeechSynthesisUtterance(sentenceText);
      const voices = window.speechSynthesis.getVoices() || [];
      const safeSpeed = getSafeRate(speechSpeed);

      if (accentMode === 'bd') {
        const bdVoice = voices.find(v => v.lang.includes('en-IN') || v.name.includes('India')) || voices.find(v => v.lang.startsWith('en')) || voices[0];
        if (bdVoice) { utterance.voice = bdVoice; utterance.lang = bdVoice.lang; }
        else { utterance.lang = 'en-IN'; }
        utterance.rate = safeSpeed;
        utterance.pitch = 1.05;
      } else {
        const intlVoice = voices.find(v => v.lang.includes('en-US') || v.lang.includes('en-GB')) || voices.find(v => v.lang.startsWith('en')) || voices[0];
        if (intlVoice) { utterance.voice = intlVoice; utterance.lang = intlVoice.lang; }
        else { utterance.lang = 'en-US'; }
        utterance.rate = safeSpeed;
        utterance.pitch = 1.0;
      }

      utterance.onboundary = (e) => {
        if (e.name === 'word') {
          const wIdx = getWordIndexAtChar(sentenceText, e.charIndex);
          highlightWord('sent-' + sIdx + '-word-' + wIdx);
        }
      };

      utterance.onend = () => {
        clearWordHighlights();
        if (onDone) onDone();
      };
      utterance.onerror = () => {
        clearWordHighlights();
      };

      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.speak(utterance);
    }

    function speakSlide() {
      if (!('speechSynthesis' in window)) return;
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        clearWordHighlights();
        isSpeaking = false;
        document.getElementById('audio-btn-text').innerText = 'পাঠ শোনো';
        return;
      }

      const sentences = deck.slides[currentIdx].content.englishText || [];
      if (sentences.length === 0) return;

      isSpeaking = true;
      document.getElementById('audio-btn-text').innerText = 'থামাও';

      let sIdx = 0;
      function next() {
        if (sIdx < sentences.length && isSpeaking) {
          const cur = sIdx++;
          speakSentence(cur, next);
        } else {
          isSpeaking = false;
          clearWordHighlights();
          document.getElementById('audio-btn-text').innerText = 'পাঠ শোনো';
        }
      }
      next();
    }

    function prevSlide() {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      clearWordHighlights();
      isSpeaking = false;
      if (currentIdx > 0) { currentIdx--; renderSlide(); }
    }

    function nextSlide() {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      clearWordHighlights();
      isSpeaking = false;
      if (currentIdx < deck.slides.length - 1) { currentIdx++; renderSlide(); }
    }

    function gotoSlide(i) {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      clearWordHighlights();
      isSpeaking = false;
      currentIdx = i; renderSlide();
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') nextSlide();
      else if (e.key === 'ArrowLeft') prevSlide();
    });

    renderSlide();
  </script>
</body>
</html>`;

    const blob = new Blob([htmlTemplate], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${activeDeck.grade}_${activeDeck.lesson}_Presentation.html`.replace(/[^a-zA-Z0-9_\-\.]/g, "_");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
