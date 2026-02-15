document.addEventListener('DOMContentLoaded', () => {
    const chapterList = document.getElementById('chapter-list');
    const lessonContent = document.getElementById('lesson-content');
    const chapterTitle = document.getElementById('current-chapter-title');
    const quizContainer = document.getElementById('quiz-container');
    const quizQuestionsRef = document.getElementById('quiz-questions');
    const submitQuizBtn = document.getElementById('submit-quiz');
    const quizResult = document.getElementById('quiz-result');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const mobileMenuBtn = document.getElementById('toggle-menu');
    const sidebar = document.querySelector('.sidebar');

    let currentChapterIndex = -1; // -1 means welcome screen
    const totalChapters = courseData.length;

    // 1. Initialize Sidebar
    function initSidebar() {
        chapterList.innerHTML = '';
        courseData.forEach((chapter, index) => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.textContent = chapter.title;
            a.onclick = () => loadChapter(index);
            li.appendChild(a);
            chapterList.appendChild(li);
        });
    }

    // 2. Load Chapter
    window.loadChapter = function (index) {
        if (index < 0 || index >= totalChapters) return;

        currentChapterIndex = index;
        const chapter = courseData[index];

        // Update UI
        chapterTitle.textContent = chapter.title;
        lessonContent.innerHTML = chapter.content;

        // Update Sidebar Active State
        const links = chapterList.querySelectorAll('a');
        links.forEach(link => link.classList.remove('active'));
        if (links[index]) links[index].classList.add('active');

        // Reset and Load Quiz
        quizResult.classList.add('hidden');
        submitQuizBtn.style.display = 'block';
        loadQuiz(chapter.quiz);

        // Update Navigation Buttons
        updateNavButtons();

        // Close sidebar on mobile
        sidebar.classList.remove('open');

        // Scroll to top
        window.scrollTo(0, 0);
    };

    // 3. Load Quiz
    function loadQuiz(questions) {
        if (!questions || questions.length === 0) {
            quizContainer.classList.add('hidden');
            return;
        }

        quizContainer.classList.remove('hidden');
        quizQuestionsRef.innerHTML = '';

        questions.forEach((q, qIndex) => {
            const div = document.createElement('div');
            div.className = 'quiz-question';
            div.innerHTML = `<p><strong>${qIndex + 1}. ${q.question}</strong></p>`;

            const optionsDiv = document.createElement('div');
            optionsDiv.className = 'quiz-options';

            q.options.forEach((opt, oIndex) => {
                const btn = document.createElement('button');
                btn.textContent = opt;
                btn.onclick = () => selectOption(btn, qIndex, oIndex);
                optionsDiv.appendChild(btn);
            });

            div.appendChild(optionsDiv);
            quizQuestionsRef.appendChild(div);
        });

        // Store correct answers in DOM for checking later
        quizContainer.dataset.answers = JSON.stringify(questions.map(q => q.correct));
    }

    // 4. Handle Quiz Selection
    function selectOption(btn, questionIndex, optionIndex) {
        // Deselect others in same question
        const optionsDiv = btn.parentElement;
        const buttons = optionsDiv.querySelectorAll('button');
        buttons.forEach(b => {
            b.classList.remove('selected');
            b.dataset.selected = "false";
        });

        // Select clicked
        btn.classList.add('selected');
        btn.dataset.selected = "true";
        btn.dataset.optionIndex = optionIndex;
    }

    // 5. Submit Quiz
    submitQuizBtn.onclick = () => {
        const correctAnswers = JSON.parse(quizContainer.dataset.answers || "[]");
        let score = 0;
        const questionDivs = quizQuestionsRef.querySelectorAll('.quiz-question');

        questionDivs.forEach((div, index) => {
            const optionsDiv = div.querySelector('.quiz-options');
            const selectedBtn = optionsDiv.querySelector('button[data-selected="true"]');
            const allBtns = optionsDiv.querySelectorAll('button');
            const correctIndex = correctAnswers[index];

            // Reset styles
            allBtns.forEach(b => {
                b.classList.remove('correct', 'wrong');
                b.disabled = true; // Disable further interaction
            });

            // Mark Correct Answer
            allBtns[correctIndex].classList.add('correct');

            if (selectedBtn) {
                const userIndex = parseInt(selectedBtn.dataset.optionIndex);
                if (userIndex === correctIndex) {
                    score++;
                } else {
                    selectedBtn.classList.add('wrong');
                }
            }
        });

        // Show Result
        quizResult.innerHTML = `<h3>Rezultat: ${score} din ${correctAnswers.length} corecte!</h3>`;
        if (score === correctAnswers.length) {
            quizResult.innerHTML += `<p>🎉 Felicitări! Ai răspuns corect la toate întrebările.</p>`;
        } else {
            quizResult.innerHTML += `<p>Mai parcurge o dată materia pentru a reține mai bine informațiile.</p>`;
        }

        quizResult.classList.remove('hidden');
        submitQuizBtn.style.display = 'none'; // Hide submit button after checking
    };

    // 6. Navigation
    function updateNavButtons() {
        prevBtn.disabled = currentChapterIndex <= 0;
        // Allows "Next" even on last chapter (could loop or just stop)
        if (currentChapterIndex === totalChapters - 1) {
            nextBtn.textContent = "Final curs";
            nextBtn.disabled = true;
        } else {
            nextBtn.textContent = "Următor ➡";
            nextBtn.disabled = false;
        }
    }

    prevBtn.onclick = () => {
        if (currentChapterIndex > 0) loadChapter(currentChapterIndex - 1);
    };

    nextBtn.onclick = () => {
        if (currentChapterIndex < totalChapters - 1) loadChapter(currentChapterIndex + 1);
    };

    // 7. Mobile Menu
    mobileMenuBtn.onclick = () => {
        sidebar.classList.toggle('open');
    };

    // Initialize
    initSidebar();
});
