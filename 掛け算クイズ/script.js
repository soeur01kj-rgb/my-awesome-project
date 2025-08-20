<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <title>掛け算クイズ</title>
  <style>
    body {
      background-color: #fefefe;
      background-image: repeating-linear-gradient(
        to bottom,
        #fefefe 0px,
        #fefefe 22px,
        #d0e7ff 22px,
        #d0e7ff 23px
      );
      font-family: 'Zen Maru Gothic', sans-serif;
      text-align: center;
      margin: 0;
      padding-top: 60px;
    }

    .container {
      display: inline-block;
      padding: 30px;
      border-radius: 10px;
    }

    #question {
      font-size: 2em;
      margin: 20px auto;
      background: white;
      padding: 30px;
      border-radius: 10px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.15);
      width: 80%;
      max-width: 400px;
      transition: transform 0.6s ease;
    }

    #answer {
      font-size: 1.5em;
      width: 120px;
      padding: 5px;
      border-radius: 10px;
      border: 2px solid #ff69b4;
      text-align: center;
      margin-top: 20px;
    }

    #result {
      margin-top: 15px;
      font-size: 2em;
      font-weight: bold;
      color: red;
    }

    #score {
      margin-top: 20px;
      font-weight: bold;
      font-size: 1.3em;
      color: #333;
    }

    #modeDisplay {
      margin-top: 10px;
      font-size: 1.2em;
      color: #0066cc;
    }

    #buttonPanel {
      margin-top: 25px;
    }

    button {
      margin: 5px;
      padding: 10px 20px;
      font-size: 1.2em;
      background-color: #ff69b4;
      color: white;
      border: none;
      border-radius: 10px;
      cursor: pointer;
    }

    button:hover {
      background-color: #ff85c1;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>掛け算プリントクイズ</h1>
    <div id="question">3 × 7 = ?</div>
    <input type="text" id="answer" autocomplete="off" />
    <button onclick="checkAnswer()">答える！</button>
    <div id="result"></div>
    <div id="score">得点: 0</div>
    <div id="modeDisplay"></div>

    <!-- 得点の下にボタンをまとめて配置 -->
    <div id="buttonPanel">
      <button onclick="showWrongAnswers()">間違えた問題一覧</button>
      <button onclick="startReviewMode()">復習モード開始</button>
    </div>
  </div>

  <!-- 効果音 -->
  <audio id="correctSound" preload="auto">
    <source src="sounds/Quiz-Ding_Dong05-3(Fast-Single).mp3" type="audio/mpeg">
  </audio>
  <audio id="wrongSound" preload="auto">
    <source src="sounds/Quiz-Buzzer04-1(Mid).mp3" type="audio/mpeg">
  </audio>
  <audio id="flipSound" preload="auto">
    <source src="sounds/paper06.mp3" type="audio/mpeg">
  </audio>

  <script>
    let num1, num2;
    let score = 0;
    let retryQuestion = null;
    let wrongAnswers = [];
    let isReviewMode = false;
    let reviewIndex = 0;

    const correctSound = document.getElementById("correctSound");
    const wrongSound = document.getElementById("wrongSound");
    const flipSound = document.getElementById("flipSound");
    const resultElem = document.getElementById("result");
    const questionElem = document.getElementById("question");

    function generateQuestion() {
      num1 = Math.floor(Math.random() * 9) + 1;
      num2 = Math.floor(Math.random() * 9) + 1;
      retryQuestion = null;
      updateQuestion();
    }

    function generateReviewQuestion() {
      if (reviewIndex >= wrongAnswers.length) {
        isReviewMode = false;
        document.getElementById("modeDisplay").textContent = "";
        alert("復習完了！すべての問題に挑戦しました。");
        generateQuestion();
        return;
      }
      const current = wrongAnswers[reviewIndex];
      const parts = current.match(/(\d+)\s×\s(\d+)/);
      num1 = parseInt(parts[1]);
      num2 = parseInt(parts[2]);
      updateQuestion();
    }

    function updateQuestion() {
      questionElem.textContent = `${num1} × ${num2} = ?`;
      document.getElementById("answer").value = "";
      document.getElementById("answer").focus();
      resultElem.textContent = "";
      questionElem.style.transform = "rotateX(0deg)";
    }

    function flipToNextQuestion() {
      questionElem.style.transform = "rotateX(90deg)";
      flipSound.currentTime = 0;
      flipSound.play();
      setTimeout(() => {
        if (isReviewMode) {
          generateReviewQuestion();
        } else if (retryQuestion) {
          [num1, num2] = retryQuestion;
          retryQuestion = null;
          updateQuestion();
        } else {
          generateQuestion();
        }
      }, 600);
    }

    function checkAnswer() {
      const userAnswer = parseInt(document.getElementById("answer").value);
      const correctAnswer = num1 * num2;

      if (userAnswer === correctAnswer) {
        resultElem.textContent = "正解！";
        correctSound.play();
        score += 1;
        document.getElementById("score").textContent = `得点: ${score}`;

        if (isReviewMode) {
          wrongAnswers.splice(reviewIndex, 1);
        }
        setTimeout(() => flipToNextQuestion(), 1000);
      } else {
        resultElem.textContent = `正解は ${correctAnswer}`;
        wrongSound.play();

        if (!isReviewMode) {
          retryQuestion = [num1, num2];
          wrongAnswers.push(`${num1} × ${num2} = ${correctAnswer}`);
        } else {
          reviewIndex++;
        }
        setTimeout(() => flipToNextQuestion(), 1000);
      }
    }

    function showWrongAnswers() {
      let html = "<h3>❌間違えた問題一覧:</h3>";
      if (wrongAnswers.length === 0) {
        html += "<p>今のところ間違えた問題はありません！</p>";
      } else {
        html += "<ul>";
        wrongAnswers.forEach(problem => {
          html += `<li>${problem}</li>`;
        });
        html += "</ul>";
      }

      const newWin = window.open("", "_blank");
      newWin.document.write(`
        <html><head><title>間違えた問題</title></head>
        <body style="font-family: sans-serif; padding: 20px;">
          ${html}
        </body></html>
      `);
      newWin.document.close();
    }

    function startReviewMode() {
      if (wrongAnswers.length === 0) {
        alert("復習する問題はまだありません！");
        return;
      }
      isReviewMode = true;
      reviewIndex = 0;
      document.getElementById("modeDisplay").textContent = "📘復習モード中";
      generateReviewQuestion();
    }

    window.onload = () => generateQuestion();

    document.getElementById("answer").addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        checkAnswer();
      }
    });
  </script>
</body>
</html>
