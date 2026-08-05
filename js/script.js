/**
 * 各要素の取得
 * ======================================================
 */
// スタートボタン
const quizStartBtn = document.querySelector('#quiz-start-btn');
// スタートオーバーレイ
const quizStart = document.querySelector('#quiz-start');
// プログレスバー
const progressFill = document.querySelector('#progress-fill');
// プログレステキスト(現在/全問題数の形式)
const currentQuestion = document.querySelector('#progress-text');
// 現在の問題番号
const questionNum = document.querySelector('#question-num');
// 問題文
const question = document.querySelector('#question');
// 選択肢 (全体とそれぞれを取得しておく)
const choiceInputs = document.querySelectorAll('input[name="choice"]');
const choiceA = document.querySelector('#choice-a');
const choiceB = document.querySelector('#choice-b');
const choiceC = document.querySelector('#choice-c');
// 解説
const explanation = document.querySelector('#explanation');
// 解説エリア
const explanationSpace = document.querySelector('#explanation-space');
// ヒント
const hint = document.querySelector('#hint');
// 答え合わせボタン
const checkAnswerBtn = document.querySelector('#check-answer');
// 次の問題へボタン
const nextQuestionBtn = document.querySelector('#next-question');
// 結果を見るボタン
const checkResultBtn = document.querySelector('#check-result');
// 結果画面
const quizResult = document.querySelector('#quiz-result');
// スコア表示要素
const score = document.querySelector('#score');
// 正答率表示要素
const accuracy = document.querySelector('#accuracy');
// もう一度トライするボタン
const startOverBtn = document.querySelector('#start-over');
// 結果によるイラスト表示のマスク
const fullScoreMask = document.querySelector('#result-extra-mask');
const fullScoreMaskone = document.querySelector('#result-extraone-mask');
// タイマー部分
const countdownText = document.querySelector('#countdown');
// jsonデータ
const url = "js/dinosaur.json";

/**
 * 問題
 * ======================================================
 */
// const questions = [
//     {
//         id: 1,
//         question: "大きくて強い肉食恐竜で、短い前あしが特徴的なのは次のうちどれでしょう？",
//         choices: {
//             a: "トリケラトプス",
//             b: "ティラノサウルス",
//             c: "プテラノドン"
//         },
//         correct: "b",
//         explanation: "ティラノサウルス（T-Rex）は、大きな体と短い前あしが特徴の肉食恐竜です。",
//         hint: "「恐竜の王様」とも呼ばれる、とても有名で人気の恐竜です。"
//     },
//     {
//         id: 2,
//         question: "顔に3本の角を持つ草食恐竜は次のうちどれでしょう？",
//         choices: {
//             a: "ステゴサウルス",
//             b: "トリケラトプス",
//             c: "ブラキオサウルス"
//         },
//         correct: "b",
//         explanation: "トリケラトプスは、名前の「トリ」が「3」を意味するように、顔に3本の角を持つ植物食の恐竜です。",
//         hint: "名前の「トリ」は数字の3という意味があります。"
//     },
//     {
//         id: 3,
//         question: "ブラキオサウルスのように首がとても長く、高い木の葉っぱを食べていた恐竜は、肉食恐竜と草食恐竜のどちらでしょう？",
//         choices: {
//             a: "肉食恐竜",
//             b: "草食恐竜",
//             c: "雑食恐竜"
//         },
//         correct: "b",
//         explanation: "木の葉っぱや草などの植物を食べる恐竜は、草食恐竜と呼ばれます。",
//         hint: "「草」食恐竜は、何を食べる恐竜でしょうか？"
//     },
//     {
//         id: 4,
//         question: "大昔にほとんどの恐竜がいなくなってしまった一番大きな理由として、科学者が考えているのは次のうちどれでしょう？",
//         choices: {
//             a: "恐竜同士のケンカが激しすぎたから",
//             b: "地面がとても冷たくなってしまったから",
//             c: "大きな隕石が地球にぶつかったから"
//         },
//         correct: "c",
//         explanation: "巨大な隕石が地球に衝突し、その後に起きた環境の変化が恐竜の絶滅の主な原因という説が最も有力です。",
//         hint: "宇宙から飛んできた、とても大きなものが関係しています。"
//     },
//     {
//         id: 5,
//         question: "次の恐竜の名前の中で、「恐竜」（Dinosaur）ではないものはどれでしょう？",
//         choices: {
//             a: "スピノサウルス",
//             b: "プテラノドン",
//             c: "ヴェロキラプトル"
//         },
//         correct: "b",
//         explanation: "プテラノドンは空を飛ぶ翼竜（よくりゅう）の仲間で、正確には「恐竜」には分類されません。",
//         hint: "この生き物は、翼を広げて空を飛ぶことができました。"
//     }
// ];
/**
 * 変数の設定
 * ======================================================
 */

// 現在の問題番号
let currentQuestionIndex = 0;

// 正答数
let correctAnswers = 0;

// カウントダウン秒数
let count = 21;

/**
 * 関数と各処理
 * ======================================================
 */

async function fetchData() {
  try {
    const result = await fetch(url);
    if(result.status === 200) {
      const questions = await result.json();
      outPut(questions);
    } else {
      alert('サーバ接続成功しましたが、データが取得できませんでした。');
    }
  } catch(error) {
    console.log(error);
  }
}
fetchData();

function outPut(questions) {
    // スタートボタンと第1問目の問題表示
    quizStartBtn.addEventListener('click', () => {
        quizStart.classList.add('is-started');
        displayQuestion(currentQuestionIndex);
    });
    
    // 問題を表示する機能
    function displayQuestion(index) {
        const q = questions[index];
        questionNum.textContent = q.id;
        question.textContent = q.question;
        choiceA.textContent = q.choices.a;
        choiceB.textContent = q.choices.b;
        choiceC.textContent = q.choices.c;
        hint.textContent = q.hint;
        progressFill.style.width = `${(index + 1) / questions.length * 100}%`;
        currentQuestion.textContent = `${index + 1} / ${questions.length}`;
        for(let i = 0; i < choiceInputs.length; i++) {
            choiceInputs[i].disabled = false;
            choiceInputs[i].checked = false;
            explanationSpace.classList.remove('is-shown');
        }
        
        // タイマー機能
        count = 21;

        countdownText.classList.remove('timeup');
        countdownText.textContent = '';
        countdownText.insertAdjacentHTML('beforeend',`あと <span id="timer"></span> 秒`);
        const timer = document.querySelector('#timer');
        const countDown = setInterval(() => {
            count--;
            timer.textContent = count;
            if(count < 1) {
                clearInterval(countDown);
                countdownText.classList.add('timeup');
                countdownText.textContent = 'タイムアップ！！';
                checkAnswerBtn.disabled = false;
                displayAnswer();
            }
        }, 1000);
    }
    
    // 選択肢の変更を監視し、答え合わせボタンの状態を更新
    choiceInputs.forEach(choiceInput => {
        choiceInput.addEventListener('change', () => {
            checkAnswerBtn.disabled = false;
        });
    });
    
    // 正誤を表示する処理
    function displayAnswer() {
        const q = questions[currentQuestionIndex];
        const selectedInput = document.querySelector('input[name="choice"]:checked');
        const correctValue = q.correct;
    
        // タイマー終了時自動で正答を表示
        if(!selectedInput) {
            explanation.textContent = q.explanation;
            explanationSpace.classList.add('is-shown');
    
            for(let i = 0; i < choiceInputs.length; i++) {
                choiceInputs[i].disabled = true;
                choiceInputs[i].checked = false;
            }
    
            checkAnswerBtn.disabled = true;
            if(currentQuestionIndex < questions.length - 1) {
                nextQuestionBtn.disabled = false;
            } else {
                checkResultBtn.classList.add('is-shown');
                checkResultBtn.disabled = false;
            }
    
            document.querySelector(`input[value="${correctValue}"]`).classList.add('correct');
    
        } else {
            // 通常の動き
            const selectedValue = selectedInput.value;
        
            explanation.textContent = q.explanation;
            explanationSpace.classList.add('is-shown');
        
            for(let i = 0; i < choiceInputs.length; i++) {
                choiceInputs[i].disabled = true;
                choiceInputs[i].checked = false;
            }
        
            if(selectedValue === correctValue) {
                selectedInput.classList.add('correct');
                correctAnswers++;
            } else {
                document.querySelector(`input[value="${correctValue}"]`).classList.add('correct');
                selectedInput.classList.add('incorrect');
            }
        
            checkAnswerBtn.disabled = true;
            if(currentQuestionIndex < questions.length - 1) {
                nextQuestionBtn.disabled = false;
            } else {
                checkResultBtn.classList.add('is-shown');
                checkResultBtn.disabled = false;
            }
        }
    }
    
    // 答え合わせボタンのクリックイベント
    checkAnswerBtn.addEventListener('click', () => {
        displayAnswer();
        count = 0;
    });
    
    // 次の問題へボタンのクリックイベント
    nextQuestionBtn.addEventListener('click', () => {
        choiceInputs.forEach(choiceInput => {
            choiceInput.classList.remove('correct', 'incorrect');
        });
        currentQuestionIndex++;
        displayQuestion(currentQuestionIndex);
        nextQuestionBtn.disabled = true;
    });
    
    // 結果を見るボタンのクリックイベント
    checkResultBtn.addEventListener('click', () => {
        choiceInputs.forEach(choiceInput => {
            choiceInput.classList.remove('correct', 'incorrect');
            choiceInput.checked = false;
        });
        questionNum.textContent = "";
        question.textContent = "";
        choiceA.textContent = "";
        choiceB.textContent = "";
        choiceC.textContent = "";
        hint.textContent = "";
        progressFill.style.width = '';
        currentQuestion.textContent = '';
        explanationSpace.classList.remove('is-shown');
        checkResultBtn.disabled = true;
        checkAnswerBtn.disabled = true;
        nextQuestionBtn.disabled = true;
    
        quizResult.classList.add('is-shown');
        score.textContent = `${correctAnswers} / ${questions.length}`;
        accuracy.textContent = Math.round((correctAnswers / questions.length) * 100);
    
        // 点数によるイラスト表示
        if(correctAnswers === questions.length) {
            fullScoreMask.classList.add('is-shown');
        } else if(correctAnswers === questions.length - 1) {
            fullScoreMaskone.classList.add('is-shown');
        }
    });
    
    // イラストメッセージを消す
    fullScoreMask.addEventListener('click', () => {
        fullScoreMask.classList.remove('is-shown');
    });
    fullScoreMaskone.addEventListener('click', () => {
        fullScoreMaskone.classList.remove('is-shown');
    });
    
    // もう一度トライするボタンのクリックイベント
    startOverBtn.addEventListener('click', () => {
        currentQuestionIndex = 0;
        correctAnswers = 0;
        quizResult.classList.remove('is-shown');
        checkResultBtn.classList.remove('is-shown');
        quizStart.classList.remove('is-started');
        countdownText.textContent = '';
    });

}







