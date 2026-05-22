import { QUIZ_QUESTIONS, QUIZ_RESULTS, getQuizIconHtml } from '../data.js';

let currentQuestionIndex = 0;
let userScore = 0;
let selectedOptionIndex = null;
let showExplanation = false;

export function initQuiz(elementId) {
  const container = document.getElementById(elementId);
  if (!container) return;

  render(container);
}

function render(container) {
  // If finished
  if (currentQuestionIndex >= QUIZ_QUESTIONS.length) {
    renderResult(container);
    return;
  }

  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];

  container.innerHTML = `
    <div class="bg-white border-4 border-brand-dark p-6 rounded-3xl shadow-neo relative overflow-hidden transition-all duration-300">
      
      <!-- Quiz Progress Header -->
      <div class="flex justify-between items-center border-b-2 border-brand-dark/10 pb-3 mb-6">
        <span class="font-display font-black text-sm uppercase text-brand-red">Pertanyaan ${currentQuestionIndex + 1}/${QUIZ_QUESTIONS.length}</span>
        <div class="flex space-x-1">
          ${QUIZ_QUESTIONS.map((_, idx) => `
            <div class="w-6 h-2 rounded-full border border-brand-dark ${
              idx <= currentQuestionIndex ? 'bg-brand-red' : 'bg-neutral-200'
            }"></div>
          `).join('')}
        </div>
      </div>

      <!-- Question Text -->
      <h3 class="text-xl sm:text-2xl font-black uppercase mb-6 leading-snug">
        "${currentQuestion.question}"
      </h3>

      <!-- Options List -->
      <div class="space-y-3">
        ${currentQuestion.options.map((opt, optIdx) => {
          const isSelected = selectedOptionIndex === optIdx;
          let btnClass = 'bg-white border-brand-dark hover:bg-neutral-50';
          if (showExplanation) {
            if (isSelected) {
              btnClass = 'bg-brand-yellow border-brand-dark ring-2 ring-brand-dark';
            } else {
              btnClass = 'bg-neutral-100 border-neutral-300 opacity-60 pointer-events-none';
            }
          }

          return `
            <button data-opt-idx="${optIdx}" class="option-btn w-full text-left p-4 border-2 rounded-2xl font-semibold text-sm sm:text-base flex items-center space-x-3 transition-all duration-150 ${btnClass}">
              <div class="w-6 h-6 rounded-full border-2 border-brand-dark flex items-center justify-center font-bold text-xs bg-brand-cream shrink-0">
                ${String.fromCharCode(65 + optIdx)}
              </div>
              <span class="flex-1">${opt.text}</span>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Dynamic explanation response box -->
      ${showExplanation ? `
        <div class="mt-6 border-2 border-brand-dark p-4 bg-brand-cream rounded-xl font-handwritten text-lg font-bold text-brand-red animate-[bounce_0.5s_ease-out_1]">
          💬 Uda bilang: "${currentQuestion.options[selectedOptionIndex].reply}"
        </div>
      ` : ''}

    </div>
  `;

  attachEvents(container);
}

function renderResult(container) {
  // Find match result
  const finalResult = QUIZ_RESULTS.find(
    r => userScore >= r.minPoints && userScore <= r.maxPoints
  ) || QUIZ_RESULTS[QUIZ_RESULTS.length - 1];

  container.innerHTML = `
    <div class="bg-white border-4 border-brand-dark p-8 rounded-3xl shadow-neo text-center space-y-6 relative overflow-hidden animate-[fadeIn_0.4s_ease-out]">
      
      <!-- Big Result Icon/Emoji -->
      <div class="flex items-center justify-center mx-auto rotate-[-6deg] w-24 h-24">
        ${getQuizIconHtml(finalResult.title, "w-24 h-24 text-5xl")}
      </div>

      <div class="space-y-2">
        <span class="font-display font-black text-xs sm:text-sm uppercase text-brand-green tracking-widest block">Gelar Karakter Lo:</span>
        <h3 class="text-3xl font-black uppercase text-brand-red tracking-tight">${finalResult.title}</h3>
        <p class="font-display font-bold text-sm text-brand-dark/50">Skor Total: ${userScore} Poin</p>
      </div>

      <p class="text-brand-dark/80 font-medium text-sm sm:text-base bg-brand-cream/50 border-2 border-brand-dark border-dashed p-4 rounded-2xl leading-relaxed">
        "${finalResult.desc}"
      </p>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <button id="share-quiz-btn" class="hand-drawn-button bg-brand-yellow text-brand-dark py-3 font-display font-black uppercase text-sm tracking-wider flex items-center justify-center space-x-2">
          <i class="fa-solid fa-share-nodes"></i>
          <span>Share Hasil Kuis</span>
        </button>
        <button id="restart-quiz-btn" class="hand-drawn-button bg-white text-brand-dark py-3 font-display font-bold uppercase text-sm tracking-wider hover:bg-neutral-50">
          Ulangi Kuis
        </button>
      </div>

    </div>
  `;

  // Attach Result Events
  const shareBtn = container.querySelector('#share-quiz-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      const shareText = `Hasil Quiz 'Seberapa Padang Lu?' Padang Vibes:\n\nGelar: ${finalResult.title} (${userScore} Poin!)\n"${finalResult.desc}"\n\nCek level lo dan pesan Nasi Padang kustom di padangvibes.com 🌶️🔥`;
      navigator.clipboard.writeText(shareText).then(() => {
        alert('Teks hasil kuis disalin ke clipboard! Siap di-share ke X/Twitter/WhatsApp group lo! 😎');
      }).catch(err => {
        alert('Gagal menyalin hasil kuis, salin manual ya!');
      });
    });
  }

  const restartBtn = container.querySelector('#restart-quiz-btn');
  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      currentQuestionIndex = 0;
      userScore = 0;
      selectedOptionIndex = null;
      showExplanation = false;
      render(container);
    });
  }
}

function attachEvents(container) {
  const optionBtns = container.querySelectorAll('.option-btn');
  optionBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (showExplanation) return; // Prevent double click

      const optIdx = parseInt(e.currentTarget.getAttribute('data-opt-idx'));
      selectedOptionIndex = optIdx;
      showExplanation = true;

      // Add points
      const question = QUIZ_QUESTIONS[currentQuestionIndex];
      userScore += question.options[optIdx].points;

      render(container);

      // Transition to next question after 2 seconds
      setTimeout(() => {
        currentQuestionIndex++;
        selectedOptionIndex = null;
        showExplanation = false;
        render(container);
      }, 2000);
    });
  });
}
