document.addEventListener("DOMContentLoaded", function () {
  const audio = document.querySelector("audio");
  const lyrics = document.querySelector("#lyrics");
  const playIcon = document.getElementById("playIcon");
  let intervalId = null;
  let confetiLanzado = false;

  const lyricsData = [
    { text: "No es secreto, tú me tiene' loco", time: 0 },
    { text: "Me siento en LSD cuando te toco", time: 5 },
    { text: "Soy un tonto y mil vece' me equivoco", time: 11 },
    { text: "Te quiero siempre a mi ladito como Yōko", time: 17 },
    { text: "Oh, no te vaya' nunca", time: 24 },
    { text: "Oh, no te vaya' nunca", time: 30 },
    { text: "Oh, no te vaya' nunca", time: 36 },
    { text: "Oh, no te vaya' nunca", time: 41 },
    { text: "Prefiero tus labio' a cualquier premio", time: 52 },
    { text: "Prefiero tu boca que un número uno", time: 55 },
    { text: "¿Cómo llegué a ser tu rey? Eso es un misterio", time: 57 },
    { text: "Un atardecer contigo no lo cambio por ninguno", time: 60 },
    { text: "Si tú me quisiste cuando ni yo me quería", time: 63 },
    { text: "Que tú me quisiste cuando ni yo me quería, eh", time: 69 },
    { text: "Yo tan T'Chala, tú tan princesa Diana", time: 75 },
    { text: "En la cama Lana Rhoades, en la calle siempre es pana", time: 78 },
    { text: "Soñé que estaba contigo en la portada", time: 81 },
    { text: "De Vogue, los dos vestido' de Prada", time: 84 },
    { text: "Que nos grabábamo' en el sofá Eames de la sala", time: 86 },
    { text: "Y lo enseñaba en Sunset y Cannes to' el mundo lo amaba", time: 89 },
    { text: "Este es el amor del cual mi abuelito me hablaba", time: 93 },
    { text: "Querer estar a tu la'o hasta que el pelo esté lleno de cana'", time: 96 },
    { text: "Yo quiero, quiero, quiero, quiero verte brillar por siempre", time: 100 },
    { text: "Yo quiero, quiero, quiero, quiero verte bailar por siempre, yeah", time: 110 },
    { text: "Tú y yo por siempre", time: 113 },
    { text: "Baby, tú y yo por siempre", time: 115 },
    { text: "No es secreto, tú me tiene' loco", time: 120 },
    { text: "Me siento en LSD cuando te toco", time: 126 },
    { text: "Soy un tonto y mil vece' me equivoco", time: 132 },
    { text: "Te quiero siempre a mi ladito como Yōko", time: 137 },
    { text: "Oh, no te vaya' nunca", time: 144 },
  ];

  function updateLyrics() {
    const currentTime = Math.floor(audio.currentTime);
    const line = lyricsData.find(
      (line, i) =>
        currentTime >= line.time &&
        (i === lyricsData.length - 1 || currentTime < lyricsData[i + 1].time)
    );

    if (line && lyrics.innerHTML !== line.text) {
      lyrics.innerHTML = line.text;
      lyrics.style.opacity = 0;
      setTimeout(() => {
        lyrics.style.transition = "opacity 0.5s ease-in";
        lyrics.style.opacity = 1;
      }, 100);
    }
  }

  function lluviaDeConfeti() {
    const duration = 15 * 1000; 
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }

  playIcon.addEventListener("click", function () {
    if (!audio.paused) {
      audio.pause();
      playIcon.classList.remove("bx-pause-circle");
      playIcon.classList.add("bx-play-circle");
    } else {
      audio.play().then(() => {
        playIcon.classList.remove("bx-play-circle");
        playIcon.classList.add("bx-pause-circle");

        if (!intervalId) {
          intervalId = setInterval(updateLyrics, 500);
        }

        if (!confetiLanzado) {
          lluviaDeConfeti();
          confetiLanzado = true;
        }
      }).catch(err => {
        console.error("No se pudo reproducir el audio automáticamente:", err);
      });
    }
  });


  setTimeout(() => {
    const titulo = document.querySelector(".titulo");
    if (titulo) {
      titulo.style.animation = "fadeOut 3s ease-in-out forwards";
      setTimeout(() => {
        titulo.style.display = "none";
      }, 3000);
    }
  }, 216000);
});
