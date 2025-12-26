document.addEventListener('DOMContentLoaded', () => {
    // --- Morse & Tree Data ---
    const morseAlphabet = { 'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.', 'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..', 'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.', 'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-', 'Y': '-.--', 'Z': '--..', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.', '0': '-----' };
    const morseToLetter = Object.fromEntries(Object.entries(morseAlphabet).map(a => a.reverse()));
    const treeStructure = { '': { T: '-', E: '.' }, T: { M: '-', N: '.' }, E: { I: '.', A: '-' }, M: { O: '-', G: '.' }, N: { K: '-', D: '.' }, I: { S: '.', U: '-' }, A: { W: '.', R: '-' }, G: { Z: '.', Q: '-' }, K: { Y: '-', C: '.' }, D: { X: '-', B: '.' }, S: { H: '.', V: '-' }, U: { F: '.', ' ': '-' }, W: { J: '-', P: '.' }, R: { ' ': '-', L: '.' } };
    
    // --- UI Elements ---
    const visualContainer = document.getElementById('visual-decoder');
    const startNodeContainer = document.getElementById('start-node-container');
    const textInput = document.getElementById('text-input');
    const morseInput = document.getElementById('morse-input');
    const morseOutput = document.getElementById('morse-output');
    const textOutput = document.getElementById('text-output');
    
    const nodes = {};
    const lines = {};

    // --- Audio Engine ---
    let audioCtx = null;
    const MORSE_UNIT = 80; // ms
    const MORSE_FREQ = 600; // Hz

    function playTone(duration) {
        if (!audioCtx) return;
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.frequency.value = MORSE_FREQ;
        gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(1, audioCtx.currentTime + 0.01);

        oscillator.start(audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration);
        oscillator.stop(audioCtx.currentTime + duration);
    }

    // --- Simulation Controller ---
    const simulationController = {
        isPlaying: false,
        stop() { this.isPlaying = false; },
        start() { this.isPlaying = true; }
    };

    // --- Core Functions ---
    function buildTree() {
        visualContainer.innerHTML = ''; // Clear previous tree
        visualContainer.appendChild(startNodeContainer); // Re-add start button

        const positions = {};
        const queue = [{ char: '', path: '', x: 50, y: 15, depth: 0 }];
        visited = new Set(['']);

        while (queue.length > 0) {
            const { char, path, x, y, depth } = queue.shift();
            
            // Create Node
            const nodeEl = document.createElement('div');
            nodeEl.classList.add('node');
            nodeEl.textContent = char;
            nodeEl.style.left = `${x}%`;
            nodeEl.style.top = `${y}%`;
            nodeEl.style.transform = 'translateX(-50%)';
            visualContainer.appendChild(nodeEl);
            nodes[path] = nodeEl;
            positions[path] = { x, y };

            const children = treeStructure[char];
            if (children) {
                const spread = 45 / (depth + 1.5);
                
                // Dot (Left)
                const dotChildChar = children['.'];
                if (dotChildChar && !visited.has(dotChildChar)) {
                    const childX = x - spread;
                    const childY = y + 22;
                    drawLine(x, y, childX, childY, path, path + '.');
                    queue.push({ char: dotChildChar, path: path + '.', x: childX, y: childY, depth: depth + 1 });
                    visited.add(dotChildChar);
                }

                // Dash (Right)
                const dashChildChar = children['-'];
                if (dashChildChar && !visited.has(dashChildChar)) {
                    const childX = x + spread;
                    const childY = y + 22;
                    drawLine(x, y, childX, childY, path, path + '-');
                    queue.push({ char: dashChildChar, path: path + '-', x: childX, y: childY, depth: depth + 1 });
                    visited.add(dashChildChar);
                }
            }
        }
    }

    function drawLine(x1, y1, x2, y2, startPath, endPath) {
        const line = document.createElement('div');
        const parentRect = visualContainer.getBoundingClientRect();
        const nodeSize = 40;

        const realX1 = parentRect.width * (x1 / 100);
        const realY1 = parentRect.height * (y1 / 100) + nodeSize / 2;
        const realX2 = parentRect.width * (x2 / 100);
        const realY2 = parentRect.height * (y2 / 100) + nodeSize / 2;

        const length = Math.sqrt((realX2 - realX1)**2 + (realY2 - realY1)**2);
        const angle = Math.atan2(realY2 - realY1, realX2 - realX1) * 180 / Math.PI;

        line.classList.add('line');
        line.style.width = `${length}px`;
        line.style.height = '3px';
        line.style.position = 'absolute';
        line.style.left = `${realX1}px`;
        line.style.top = `${realY1}px`;
        line.style.transformOrigin = '0 0';
        line.style.transform = `rotate(${angle}deg)`;
        visualContainer.appendChild(line);
        lines[endPath] = line;
    }
    
    function clearHighlights() {
        document.querySelectorAll('.active').forEach(el => el.classList.remove('active'));
    }
    
    async function simulateMorse() {
        if (simulationController.isPlaying) {
            simulationController.stop();
            return;
        }
        
        const morseToSimulate = morseOutput.textContent;
        if (!morseToSimulate) return;

        simulationController.start();
        updateStartButton(true);
        clearHighlights();

        const words = morseToSimulate.split('/');
        for (let i = 0; i < words.length; i++) {
            if (!simulationController.isPlaying) break;
            const letters = words[i].trim().split(' ');
            
            for (let j = 0; j < letters.length; j++) {
                if (!simulationController.isPlaying) break;
                const letter = letters[j];
                let currentPath = '';
                startNodeContainer.classList.add('active');
                
                for (const signal of letter) {
                    if (!simulationController.isPlaying) break;
                    currentPath += signal;
                    
                    const duration = signal === '.' ? MORSE_UNIT : MORSE_UNIT * 3;
                    playTone(duration / 1000);
                    
                    if (nodes[currentPath]) nodes[currentPath].classList.add('active');
                    if (lines[currentPath]) lines[currentPath].classList.add('active');
                    
                    await new Promise(r => setTimeout(r, duration));
                    await new Promise(r => setTimeout(r, MORSE_UNIT)); // Intra-letter gap
                }
                
                clearHighlights();
                await new Promise(r => setTimeout(r, MORSE_UNIT * 2)); // Inter-letter gap (total 3 units)
            }

            if (i < words.length - 1) { // Word gap
                await new Promise(r => setTimeout(r, MORSE_UNIT * 4)); // Inter-word gap (total 7 units)
            }
        }
        
        simulationController.stop();
        updateStartButton(false);
        clearHighlights();
    }
    
    function updateStartButton(isPlaying) {
        startNodeContainer.querySelector('.play-icon').style.display = isPlaying ? 'none' : 'block';
        startNodeContainer.querySelector('.stop-icon').style.display = isPlaying ? 'block' : 'none';
        if (!isPlaying) startNodeContainer.classList.remove('active');
    }

    // --- Event Listeners & Initial Setup ---
    function initialize() {
        // Inject SVG icons
        startNodeContainer.innerHTML = `
            <svg class="play-icon" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"></path></svg>
            <svg class="stop-icon" viewBox="0 0 24 24"><path d="M6 6h12v12H6z"></path></svg>
        `;
        buildTree();
        
        textInput.addEventListener('input', () => {
            const text = textInput.value.toUpperCase();
            morseOutput.textContent = text.split('').map(char => morseAlphabet[char] || (char === ' ' ? '/' : '')).join(' ');
        });

        morseInput.addEventListener('input', () => {
             const morse = morseInput.value.trim();
             textOutput.textContent = morse.split(' / ').map(word => 
                word.split(' ').map(code => morseToLetter[code] || '').join('')
            ).join(' ');
        });

        startNodeContainer.addEventListener('click', () => {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            simulateMorse();
        });

        window.addEventListener('resize', buildTree);
    }
    
    initialize();
});