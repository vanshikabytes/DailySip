const cups = document.querySelectorAll('.cup.small');
    const fill = document.getElementById('fill');
    const remained = document.getElementById('remained');
    const message = document.getElementById('message');
    const resetBtn = document.getElementById('reset');
    const hydrationTip = document.getElementById('hydration-tip');

    const hydrationTips = [
      "Start your day with a glass of water.",
      "Feeling tired? Maybe you're dehydrated.",
      "Drink water before every meal.",
      "Add a slice of lemon for flavor.",
      "Keep a bottle with you always.",
      "Don’t wait until you’re thirsty!",
      "Set regular reminders to drink.",
      "Drinking water helps clear skin!",
      "Cold water boosts metabolism slightly.",
      "Avoid sugary drinks—choose water instead.",
    ];

    function showRandomTip() {
      const randomIndex = Math.floor(Math.random() * hydrationTips.length);
      hydrationTip.innerText = hydrationTips[randomIndex];
    }

    setInterval(showRandomTip, 5000);
    showRandomTip();

    const totalGlasses = 8;
    const glassVolume = 250; // ml
    const dailyGoal = totalGlasses * glassVolume; // 2000 ml

    const messages = [
      "Let's get started!",
      "Nice sip!",
      "You're doing great!",
      "Halfway there!",
      "Keep sipping!",
      "Almost done!",
      "Just a few more!",
      "One left!",
      "Hydration complete! 💧"
    ];

    cups.forEach((cup, idx) => {
      cup.addEventListener('click', () => highlightCups(idx));
    });

    resetBtn.addEventListener('click', () => {
      cups.forEach(cup => cup.classList.remove('active'));
      updateBigCup();
    });

    function highlightCups(idx) {
      if (cups[idx].classList.contains('active') &&
          (!cups[idx + 1] || !cups[idx + 1].classList.contains('active'))) {
        idx--;
      }

      cups.forEach((cup, i) => {
        if (i <= idx) {
          cup.classList.add('active');
        } else {
          cup.classList.remove('active');
        }
      });

      updateBigCup();
    }

    function updateBigCup() {
      const activeCups = document.querySelectorAll('.cup.small.active').length;
      const percentage = (activeCups / totalGlasses) * 100;
      const consumed = activeCups * glassVolume;
      const remaining = (dailyGoal - consumed) / 1000;

      fill.style.height = `${percentage}%`;
      message.innerText = messages[activeCups];
      
      if (remaining > 0) {
        remained.innerText = `${remaining}L Remained`;
        remained.classList.remove('hidden');
      } else {
        remained.innerText = "Goal Reached!";
        remained.classList.add('hidden');
      }
    }