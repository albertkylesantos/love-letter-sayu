const letterContent = `
      <p>It’s been 10 months since I met you and 9 months since I started courting you. Through those months, weeks, and days, I never once regretted meeting you and having you become part of my life! AYIEEE ❤️</p>
      <p>I’m so happy for these 10 beautiful months we’ve shared together, and I hope you’re ready for many more weeks, months, and years of kulitan, laughter, and endless love with me. You are my safe place, my joy, and my favorite person to annoy forever.</p>
      <p>I’m happy for these 10 months with you, and I hope you’re ready for countless more weeks, months, and years of kulitan and love with me — because I’m never letting go.</p>
      <div class="signature">Always yours,<br>Noah</div>
    `;

    document.getElementById('loveLetter').innerHTML = letterContent;

    function createHeart() {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.animationDuration = (3 + Math.random() * 2) + 's';
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 5000);
    }

    setInterval(createHeart, 300);