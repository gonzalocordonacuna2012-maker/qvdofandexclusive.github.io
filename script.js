// Access Test Questions
const accessTestQuestions = [
    {
        question: "¿De dónde es Quevedo?",
        options: [
            { text: "Madrid", correct: false },
            { text: "Tenerife", correct: false },
            { text: "Gran Canaria", correct: true },
            { text: "Sevilla", correct: false }
        ],
        type: "multiple"
    },
    {
        question: "¿Qué canción fue clave en su éxito mundial?",
        options: [
            { text: "Columbia", correct: false },
            { text: "Quédate", correct: true },
            { text: "Vista al Mar", correct: false },
            { text: "Playa del Inglés", correct: false }
        ],
        type: "multiple"
    },
    {
        question: "Verdadero o falso: Combina ritmos alegres con letras tristes.",
        options: [
            { text: "Verdadero", correct: true },
            { text: "Falso", correct: false }
        ],
        type: "truefalse"
    },
    {
        question: "¿Con qué productor hizo una sesión muy famosa?",
        options: [
            { text: "DJ Snake", correct: false },
            { text: "Bizarrap", correct: true },
            { text: "Rels B", correct: false },
            { text: "Alizzz", correct: false }
        ],
        type: "multiple"
    },
    {
        question: "¿Qué tema aparece mucho en sus canciones?",
        options: [
            { text: "Política", correct: false },
            { text: "Terror", correct: false },
            { text: "Amor y desamor", correct: true },
            { text: "Fantasía", correct: false }
        ],
        type: "multiple"
    },
    {
        question: "Verdadero o falso: Muchas letras parten de experiencias personales.",
        options: [
            { text: "Verdadero", correct: true },
            { text: "Falso", correct: false }
        ],
        type: "truefalse"
    },
    {
        question: "¿Qué elemento aparece mucho en su música?",
        options: [
            { text: "La nieve", correct: false },
            { text: "El mar", correct: true },
            { text: "El desierto", correct: false },
            { text: "La ciudad", correct: false }
        ],
        type: "multiple"
    },
    {
        question: "¿Qué tipo de voz lo caracteriza?",
        options: [
            { text: "Muy aguda", correct: false },
            { text: "Grave y reconocible", correct: true },
            { text: "Infantil", correct: false },
            { text: "Distorsionada", correct: false }
        ],
        type: "multiple"
    },
    {
        question: "Verdadero o falso: Todas sus canciones hablan de fama.",
        options: [
            { text: "Verdadero", correct: false },
            { text: "Falso", correct: true }
        ],
        type: "truefalse"
    },
    {
        question: "¿Por qué conecta con tanta gente?",
        options: [
            { text: "Por los videoclips", correct: false },
            { text: "Por la moda", correct: false },
            { text: "Por la emoción y sinceridad", correct: true },
            { text: "Por el dinero", correct: false }
        ],
        type: "multiple"
    }
];

// Level Test Questions
const levelTests = {
    1: {
        title: "Fan Normal",
        description: "8 preguntas - Aprobar con 5 correctas",
        questions: [
            {
                question: "¿En qué idioma canta normalmente?",
                options: [
                    { text: "Inglés", correct: false },
                    { text: "Español", correct: true },
                    { text: "Francés", correct: false },
                    { text: "Italiano", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: Es un artista español.",
                options: [
                    { text: "Verdadero", correct: true },
                    { text: "Falso", correct: false }
                ],
                type: "truefalse"
            },
            {
                question: "¿Qué estilo hace principalmente?",
                options: [
                    { text: "Rock", correct: false },
                    { text: "Música urbana", correct: true },
                    { text: "Jazz", correct: false },
                    { text: "Clásica", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "¿Una canción muy conocida suya es…?",
                options: [
                    { text: "Quédate", correct: true },
                    { text: "Tusa", correct: false },
                    { text: "Despacito", correct: false },
                    { text: "Vivir Mi Vida", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: Habla mucho de sentimientos.",
                options: [
                    { text: "Verdadero", correct: true },
                    { text: "Falso", correct: false }
                ],
                type: "truefalse"
            },
            {
                question: "¿Suele mencionar su tierra en canciones?",
                options: [
                    { text: "Sí", correct: true },
                    { text: "No", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "¿Su música es actual?",
                options: [
                    { text: "Sí", correct: true },
                    { text: "No", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: Tiene muchos fans jóvenes.",
                options: [
                    { text: "Verdadero", correct: true },
                    { text: "Falso", correct: false }
                ],
                type: "truefalse"
            }
        ],
        passingScore: 5
    },
    2: {
        title: "Buen Fan",
        description: "10 preguntas - Aprobar con 7 correctas",
        questions: [
            {
                question: "¿Qué sentimiento aparece mucho en sus letras?",
                options: [
                    { text: "Miedo", correct: false },
                    { text: "Amor y desamor", correct: true },
                    { text: "Odio", correct: false },
                    { text: "Fantasía", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: Solo hace música para bailar.",
                options: [
                    { text: "Verdadero", correct: false },
                    { text: "Falso", correct: true }
                ],
                type: "truefalse"
            },
            {
                question: "¿Qué mezcla es común en su música?",
                options: [
                    { text: "Letras tristes + ritmo animado", correct: true },
                    { text: "Letras felices + música lenta", correct: false },
                    { text: "Solo instrumental", correct: false },
                    { text: "Clásica", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "¿Qué elemento aparece mucho?",
                options: [
                    { text: "El mar", correct: true },
                    { text: "La montaña", correct: false },
                    { text: "El desierto", correct: false },
                    { text: "La nieve", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: Sus canciones cuentan historias personales.",
                options: [
                    { text: "Verdadero", correct: true },
                    { text: "Falso", correct: false }
                ],
                type: "truefalse"
            },
            {
                question: "¿Qué valora más su público?",
                options: [
                    { text: "La fama", correct: false },
                    { text: "La sinceridad", correct: true },
                    { text: "La ropa", correct: false },
                    { text: "El dinero", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "¿Qué tono suele tener su música?",
                options: [
                    { text: "Infantil", correct: false },
                    { text: "Emocional", correct: true },
                    { text: "Cómico", correct: false },
                    { text: "Violento", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: Tiene identidad propia.",
                options: [
                    { text: "Verdadero", correct: true },
                    { text: "Falso", correct: false }
                ],
                type: "truefalse"
            },
            {
                question: "¿Qué hace reconocible una canción suya?",
                options: [
                    { text: "Su voz", correct: true },
                    { text: "El título", correct: false },
                    { text: "El videoclip", correct: false },
                    { text: "El productor", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: Ha evolucionado con el tiempo.",
                options: [
                    { text: "Verdadero", correct: true },
                    { text: "Falso", correct: false }
                ],
                type: "truefalse"
            }
        ],
        passingScore: 7
    },
    3: {
        title: "Fan Avanzado",
        description: "12 preguntas - Aprobar con 9 correctas",
        questions: [
            {
                question: "¿De qué trata 'Quédate'?",
                options: [
                    { text: "Una fiesta", correct: false },
                    { text: "Miedo a perder a alguien", correct: true },
                    { text: "Un viaje", correct: false },
                    { text: "Una pelea", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: El silencio también transmite emoción.",
                options: [
                    { text: "Verdadero", correct: true },
                    { text: "Falso", correct: false }
                ],
                type: "truefalse"
            },
            {
                question: "¿Qué tema casi no aparece en sus letras?",
                options: [
                    { text: "Amor", correct: false },
                    { text: "Desamor", correct: false },
                    { text: "Política", correct: true },
                    { text: "Recuerdos", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "¿Qué tipo de final usa mucho?",
                options: [
                    { text: "Cerrado", correct: false },
                    { text: "Abierto", correct: true },
                    { text: "Feliz", correct: false },
                    { text: "Cómico", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: No todo es ritmo en su éxito.",
                options: [
                    { text: "Verdadero", correct: true },
                    { text: "Falso", correct: false }
                ],
                type: "truefalse"
            },
            {
                question: "¿Desde qué punto de vista canta normalmente?",
                options: [
                    { text: "Desde él mismo", correct: true },
                    { text: "Desde otra persona", correct: false },
                    { text: "Desde un narrador externo", correct: false },
                    { text: "Desde un personaje", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "¿Qué aporta a sus canciones?",
                options: [
                    { text: "Pausas", correct: true },
                    { text: "Gritos", correct: false },
                    { text: "Ruido", correct: false },
                    { text: "Velocidad", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: Sus letras son fáciles de entender.",
                options: [
                    { text: "Verdadero", correct: true },
                    { text: "Falso", correct: false }
                ],
                type: "truefalse"
            },
            {
                question: "¿Qué sensación deja muchas veces?",
                options: [
                    { text: "Risa", correct: false },
                    { text: "Nostalgia", correct: true },
                    { text: "Enfado", correct: false },
                    { text: "Miedo", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "¿Por qué conectan tanto sus canciones?",
                options: [
                    { text: "Por moda", correct: false },
                    { text: "Por emoción real", correct: true },
                    { text: "Por polémica", correct: false },
                    { text: "Por dinero", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: Muchos fans se sienten reflejados.",
                options: [
                    { text: "Verdadero", correct: true },
                    { text: "Falso", correct: false }
                ],
                type: "truefalse"
            },
            {
                question: "¿Cómo ha sido su evolución?",
                options: [
                    { text: "Sin cambios", correct: false },
                    { text: "Progresiva", correct: true },
                    { text: "Caótica", correct: false },
                    { text: "Irregular", correct: false }
                ],
                type: "multiple"
            }
        ],
        passingScore: 9
    },
    4: {
        title: "Fan Súper Enfermo",
        description: "15 preguntas - Aprobar con 13 correctas",
        questions: [
            {
                question: "¿Qué sentimiento queda al final de muchas canciones?",
                options: [
                    { text: "Alegría", correct: false },
                    { text: "Nostalgia", correct: true },
                    { text: "Enfado", correct: false },
                    { text: "Miedo", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: El mar representa su origen.",
                options: [
                    { text: "Verdadero", correct: true },
                    { text: "Falso", correct: false }
                ],
                type: "truefalse"
            },
            {
                question: "¿Qué tipo de amor aparece más?",
                options: [
                    { text: "Perfecto", correct: false },
                    { text: "Inalcanzable", correct: true },
                    { text: "Fácil", correct: false },
                    { text: "Infantil", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "¿Qué hace únicas sus letras?",
                options: [
                    { text: "Palabras difíciles", correct: false },
                    { text: "Sinceridad", correct: true },
                    { text: "Humor", correct: false },
                    { text: "Fantasía", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: Muchas canciones parecen mensajes no enviados.",
                options: [
                    { text: "Verdadero", correct: true },
                    { text: "Falso", correct: false }
                ],
                type: "truefalse"
            },
            {
                question: "¿Qué define mejor su música?",
                options: [
                    { text: "Humor", correct: false },
                    { text: "Emoción contenida", correct: true },
                    { text: "Caos", correct: false },
                    { text: "Fantasía", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "¿Qué suele evitar?",
                options: [
                    { text: "Final cerrado", correct: true },
                    { text: "Final abierto", correct: false },
                    { text: "Ritmo", correct: false },
                    { text: "Silencio", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: Su música acompaña momentos personales.",
                options: [
                    { text: "Verdadero", correct: true },
                    { text: "Falso", correct: false }
                ],
                type: "truefalse"
            },
            {
                question: "¿Qué sienten muchos fans?",
                options: [
                    { text: "Aburrimiento", correct: false },
                    { text: "Identificación", correct: true },
                    { text: "Confusión", correct: false },
                    { text: "Risa", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "¿Qué importa más que el éxito?",
                options: [
                    { text: "La conexión", correct: true },
                    { text: "El dinero", correct: false },
                    { text: "La moda", correct: false },
                    { text: "La fama", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: Su voz es clave en su identidad.",
                options: [
                    { text: "Verdadero", correct: true },
                    { text: "Falso", correct: false }
                ],
                type: "truefalse"
            },
            {
                question: "¿Qué valoran sus fans más fieles?",
                options: [
                    { text: "Los hits", correct: false },
                    { text: "La emoción", correct: true },
                    { text: "El videoclip", correct: false },
                    { text: "La ropa", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Verdadero o falso: Su música se siente más de lo que se explica.",
                options: [
                    { text: "Verdadero", correct: true },
                    { text: "Falso", correct: false }
                ],
                type: "truefalse"
            },
            {
                question: "¿Qué palabra encaja mejor?",
                options: [
                    { text: "Vacía", correct: false },
                    { text: "Sincera", correct: true },
                    { text: "Caótica", correct: false },
                    { text: "Ruidosa", correct: false }
                ],
                type: "multiple"
            },
            {
                question: "Completa: su música no solo se escucha, se _____.",
                options: [
                    { text: "Compra", correct: false },
                    { text: "Olvida", correct: false },
                    { text: "Siente", correct: true },
                    { text: "Baila", correct: false }
                ],
                type: "multiple"
            }
        ],
        passingScore: 13
    }
};

// DOM Elements
const welcomeSection = document.getElementById('welcome');
const accessTestSection = document.getElementById('accessTest');
const levelSelectionSection = document.getElementById('levelSelection');
const levelTestSection = document.getElementById('levelTest');
const contentSection = document.getElementById('content');
const testResultSection = document.getElementById('testResult');
const startTestBtn = document.getElementById('startTestBtn');
const submitAccessTestBtn = document.getElementById('submitAccessTest');
const submitLevelTestBtn = document.getElementById('submitLevelTest');
const backToTestsBtn = document.getElementById('backToTests');
const testQuestionsDiv = document.getElementById('testQuestions');
const levelQuestionsDiv = document.getElementById('levelQuestions');
const levelTestTitle = document.getElementById('levelTestTitle');
const levelTestDesc = document.getElementById('levelTestDesc');
const resultContainer = document.getElementById('resultContainer');
const levelTestButtons = document.querySelectorAll('.level-test-btn');

// Variables to track current test
let currentTest = null;
let currentLevel = null;

// Event Listeners
startTestBtn.addEventListener('click', showAccessTest);
submitAccessTestBtn.addEventListener('click', submitAccessTest);
submitLevelTestBtn.addEventListener('click', submitLevelTest);
backToTestsBtn.addEventListener('click', showLevelSelection);

levelTestButtons.forEach(button => {
    button.addEventListener('click', function() {
        const level = parseInt(this.getAttribute('data-level'));
        showLevelTest(level);
    });
});

// Show Access Test
function showAccessTest() {
    welcomeSection.classList.add('hidden');
    accessTestSection.classList.remove('hidden');
    testQuestionsDiv.innerHTML = '';
    
    accessTestQuestions.forEach((question, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question bg-gray-700 p-4 rounded-lg';
        
        const questionTitle = document.createElement('h3');
        questionTitle.className = 'text-xl font-bold mb-3';
        questionTitle.textContent = `${index + 1}. ${question.question}`;
        questionDiv.appendChild(questionTitle);
        
        const optionsDiv = document.createElement('div');
        optionsDiv.className = 'options space-y-2';
        
        question.options.forEach(option => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option flex items-center p-2 bg-gray-600 rounded';
            
            const input = document.createElement('input');
            input.type = question.type === 'multiple' ? 'radio' : 'radio';
            input.name = `question-${index}`;
            input.value = option.text;
            input.className = 'mr-2';
            optionDiv.appendChild(input);
            
            const label = document.createElement('label');
            label.textContent = option.text;
            optionDiv.appendChild(label);
            
            optionsDiv.appendChild(optionDiv);
        });
        
        questionDiv.appendChild(optionsDiv);
        testQuestionsDiv.appendChild(questionDiv);
    });
}

// Submit Access Test
function submitAccessTest() {
    const answers = [];
    let correctAnswers = 0;
    
    accessTestQuestions.forEach((question, index) => {
        const selectedOption = document.querySelector(`input[name="question-${index}"]:checked`);
        
        if (selectedOption) {
            const userAnswer = selectedOption.value;
            const isCorrect = question.options.find(opt => opt.text === userAnswer && opt.correct);
            
            answers.push({
                question: question.question,
                userAnswer,
                isCorrect,
                correctAnswer: question.options.find(opt => opt.correct).text
            });
            
            if (isCorrect) correctAnswers++;
        } else {
            answers.push({
                question: question.question,
                userAnswer: null,
                isCorrect: false,
                correctAnswer: question.options.find(opt => opt.correct).text
            });
        }
    });
    
    showTestResult(answers, correctAnswers, 7, showLevelSelection);
}

// Show Level Selection
function showLevelSelection() {
    accessTestSection.classList.add('hidden');
    levelTestSection.classList.add('hidden');
    contentSection.classList.add('hidden');
    testResultSection.classList.add('hidden');
    levelSelectionSection.classList.remove('hidden');
}

// Show Level Test
function showLevelTest(level) {
    currentLevel = level;
    currentTest = levelTests[level];
    
    levelSelectionSection.classList.add('hidden');
    levelTestSection.classList.remove('hidden');
    levelQuestionsDiv.innerHTML = '';
    
    levelTestTitle.textContent = currentTest.title;
    levelTestDesc.textContent = currentTest.description;
    
    currentTest.questions.forEach((question, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question bg-gray-700 p-4 rounded-lg';
        
        const questionTitle = document.createElement('h3');
        questionTitle.className = 'text-xl font-bold mb-3';
        questionTitle.textContent = `${index + 1}. ${question.question}`;
        questionDiv.appendChild(questionTitle);
        
        const optionsDiv = document.createElement('div');
        optionsDiv.className = 'options space-y-2';
        
        question.options.forEach(option => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option flex items-center p-2 bg-gray-600 rounded';
            
            const input = document.createElement('input');
            input.type = question.type === 'multiple' ? 'radio' : 'radio';
            input.name = `level-question-${index}`;
            input.value = option.text;
            input.className = 'mr-2';
            optionDiv.appendChild(input);
            
            const label = document.createElement('label');
            label.textContent = option.text;
            optionDiv.appendChild(label);
            
            optionsDiv.appendChild(optionDiv);
        });
        
        questionDiv.appendChild(optionsDiv);
        levelQuestionsDiv.appendChild(questionDiv);
    });
}

// Submit Level Test
function submitLevelTest() {
    const answers = [];
    let correctAnswers = 0;
    
    currentTest.questions.forEach((question, index) => {
        const selectedOption = document.querySelector(`input[name="level-question-${index}"]:checked`);
        
        if (selectedOption) {
            const userAnswer = selectedOption.value;
            const isCorrect = question.options.find(opt => opt.text === userAnswer && opt.correct);
            
            answers.push({
                question: question.question,
                userAnswer,
                isCorrect,
                correctAnswer: question.options.find(opt => opt.correct).text
            });
            
            if (isCorrect) correctAnswers++;
        } else {
            answers.push({
                question: question.question,
                userAnswer: null,
                isCorrect: false,
                correctAnswer: question.options.find(opt => opt.correct).text
            });
        }
    });
    
    showTestResult(answers, correctAnswers, currentTest.passingScore, showContent);
}

// Show Content
function showContent() {
    levelTestSection.classList.add('hidden');
    testResultSection.classList.add('hidden');
    contentSection.classList.remove('hidden');
}

// Show Test Result
function showTestResult(answers, correctCount, passingScore, nextAction) {
    levelTestSection.classList.add('hidden');
    accessTestSection.classList.add('hidden');
    testResultSection.classList.remove('hidden');
    
    const passed = correctCount >= passingScore;
    const percentage = Math.round((correctCount / answers.length) * 100);
    
    resultContainer.innerHTML = '';
    resultContainer.className = `bg-gray-800 p-8 rounded-lg shadow-xl text-center result-animation ${passed ? 'border-green-600 border-2' : 'border-red-600 border-2'}`;
    
    const resultIcon = document.createElement('i');
    resultIcon.setAttribute('data-feather', passed ? 'check-circle' : 'x-circle');
    resultIcon.className = `w-16 h-16 mx-auto ${passed ? 'text-green-500' : 'text-red-500'}`;
    resultContainer.appendChild(resultIcon);
    
    const resultTitle = document.createElement('h2');
    resultTitle.className = 'text-3xl font-bold mt-4';
    resultTitle.textContent = passed ? '¡Felicidades!' : '¡Inténtalo de nuevo!';
    resultContainer.appendChild(resultTitle);
    
    const resultText = document.createElement('p');
    resultText.className = 'text-xl mt-2';
    resultText.textContent = `Obtuviste ${correctCount} de ${answers.length} respuestas correctas (${percentage}%)`;
    resultContainer.appendChild(resultText);
    
    const requiredText = document.createElement('p');
    requiredText.className = 'mt-2';
    requiredText.textContent = `Necesitabas al menos ${passingScore} respuestas correctas para pasar.`;
    resultContainer.appendChild(requiredText);
    
    if (passed) {
        const nextBtn = document.createElement('button');
        nextBtn.className = 'mt-6 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-full transition duration-300';
        nextBtn.textContent = 'Continuar';
        nextBtn.addEventListener('click', nextAction);
        resultContainer.appendChild(nextBtn);
    } else {
        const retryBtn = document.createElement('button');
        retryBtn.className = 'mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-full transition duration-300';
        retryBtn.textContent = currentLevel ? 'Reintentar Test' : 'Reintentar Test de Acceso';
        retryBtn.addEventListener('click', () => {
            testResultSection.classList.add('hidden');
            if (currentLevel) {
                showLevelTest(currentLevel);
            } else {
                showAccessTest();
            }
        });
        resultContainer.appendChild(retryBtn);
    }
    
    feather.replace();
}

// Initialize the app
feather.replace();