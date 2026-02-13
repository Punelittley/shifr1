        const gameData = [
            {
                title: "Найди общее",
                slides: [
                    { q: "/img/1.1.png", h: "", a: "/img/1.1q.png" },
                    { q: "/img/1.2.png", h: "", a: "/img/1.2q.png" },
                    { q: "/img/1.3.png", h: "", a: "/img/1.3q.png" },
                    { q: "/img/1.4.png", h: "", a: "/img/1.4q.png" }
                ]
            },
            {
                title: "Бой с тенью",
                slides: [
                    { q: "/img/2.1.png", h: "", a: "/img/2.1q.png" },
                    { q: "/img/2.2.png", h: "", a: "/img/2.2q.png" },
                    { q: "/img/2.3.png", h: "/img/asd.png", a: "/img/2.3q.png" },
                    { q: "/img/2.4.png", h: "/img/приора 1.png", a: "/img/2.4q.png" }
                ]
            },
            {
                title: "Киноребусы",
                slides: [
                    { q: "/img/3.1.png", h: "", a: "/img/3.1q.png" },
                    { q: "/img/3.2.png", h: "", a: "/img/3.2q.png" },
                    { q: "/img/3.3.png", h: "", a: "/img/3.3q.png" },
                    { q: "/img/3.4.png", h: "", a: "/img/3.4q.png" },
                    { q: "/img/3.5.png", h: "", a: "/img/3.5q.png" }
                ]
            },
            {
                title: "Потерянное звено",
                slides: [
                    { q: "/img/4.1.png", h: "", a: "" },
                    { q: "/img/4.2.png", h: "", a: "" },
                    { q: "/img/4.3.png", h: "", a: "" },
                    { q: "/img/4.4.png", h: "", a: "" }
                ]
            }
        ];

        let teams = [];
        let rIdx = 0, sIdx = 0;

        function addTeam() {
            const inp = document.getElementById('teamInput');
            const name = inp.value.trim().toUpperCase();
            if (name) {
                teams.push({ name, score: 0 });
                inp.value = '';
                document.getElementById('teamListPre').innerHTML = teams.map((t, i) => `<div class="team-pre-item">${i+1}. ${t.name}</div>`).join('');
                document.getElementById('startBtn').style.display = 'block';
            }
        }

        function startGame() {
            document.getElementById('reg-screen').style.display = 'none';
            renderSidebar();
            renderSlide();
        }

        function renderSidebar() {
            const list = document.getElementById('team-sidebar-list');
            list.innerHTML = teams.map((t, i) => `
                <div class="team-card">
                    <div class="team-name">${t.name}</div>
                    <div class="score-wrap">
                        <button class="score-btn" onclick="updateScore(${i},-1)">-</button>
                        <div class="score-val" id="score-${i}">${t.score}</div>
                        <button class="score-btn" onclick="updateScore(${i},1)">+</button>
                    </div>
                </div>
            `).join('');
        }

        function updateScore(i, d) {
            teams[i].score += d;
            document.getElementById(`score-${i}`).innerText = teams[i].score;
        }

        function renderSlide() {
            const slide = gameData[rIdx].slides[sIdx];
            document.getElementById('round-num-label').innerText = `РАУНД ${rIdx + 1} — ${gameData[rIdx].title}`;
            document.getElementById('question-label').innerText = `ЭТАП ${sIdx + 1}`;
            document.getElementById('main-img').src = slide.q;
            document.getElementById('hint-img').src = slide.h;
            document.getElementById('hint-container').classList.remove('visible');
            document.getElementById('prevBtn').disabled = (rIdx === 0 && sIdx === 0);
        }

        function moveSlide(d) {
            if (d === 1) {
                const isLastSlide = sIdx === gameData[rIdx].slides.length - 1;
                const isLastRound = rIdx === gameData.length - 1;
                if (isLastSlide && isLastRound) { showFinalScreen(); return; }
            }
            sIdx += d;
            if (sIdx >= gameData[rIdx].slides.length) {
                if (rIdx < gameData.length - 1) { rIdx++; sIdx = 0; } 
                else { sIdx = gameData[rIdx].slides.length - 1; }
            } else if (sIdx < 0) {
                if (rIdx > 0) { rIdx--; sIdx = gameData[rIdx].slides.length - 1; } 
                else { sIdx = 0; }
            }
            renderSlide();
        }

        function showFinalScreen() {
            document.getElementById('finish-screen').style.display = 'flex';
            const sortedTeams = [...teams].sort((a, b) => b.score - a.score);
            document.getElementById('final-results-list').innerHTML = sortedTeams.map((t, i) => `
                <div class="final-item"><span>${i+1}. ${t.name}</span><span>${t.score} PTS</span></div>
            `).join('');

            var duration = 3 * 1000;
            var animationEnd = Date.now() + duration;
            var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 7000 };

            function randomInRange(min, max) { return Math.random() * (max - min) + min; }

            var interval = setInterval(function() {
                var timeLeft = animationEnd - Date.now();
                if (timeLeft <= 0) { return clearInterval(interval); }
                var particleCount = 50 * (timeLeft / duration);
                confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
                confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
            }, 250);
        }

        function toggleHint() { document.getElementById('hint-container').classList.toggle('visible'); }
        function openAns() { document.getElementById('ans-img').src = gameData[rIdx].slides[sIdx].a; document.getElementById('modal').style.display = 'flex'; }
        function closeAns() { document.getElementById('modal').style.display = 'none'; moveSlide(1); }
