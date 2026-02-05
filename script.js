// Game State
let currentPuzzle = 0;
const totalPuzzles = 6;
let puzzlesSolved = [false, false, false, false, false, false];

// Initialize
document.addEventListener('DOMContentLoaded', function () {
    updateProgress();
    createFloatingHearts();
    initializeSlidingPuzzle();
    initializeMaze();
    initializeJigsaw();
});

// Floating Hearts Background
function createFloatingHearts() {
    const container = document.querySelector('.hearts-bg');
    const hearts = ['💕', '💖', '💗', '💓', '💝', '💞', '❤️'];

    setInterval(() => {
        const heart = document.createElement('div');
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-50px';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.opacity = '0.3';
        heart.style.animation = 'floatUp 10s linear';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

        container.appendChild(heart);

        setTimeout(() => heart.remove(), 10000);
    }, 1500);
}

// CSS Animation for floating hearts
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        from {
            transform: translateY(0) rotate(0deg);
            opacity: 0.3;
        }
        to {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Progress Bar
function updateProgress() {
    const solved = puzzlesSolved.filter(p => p).length;
    const percentage = (solved / totalPuzzles) * 100;
    document.getElementById('progressBar').style.width = percentage + '%';
    document.getElementById('currentPuzzle').textContent = solved;
}

// Start Puzzles
function startPuzzles() {
    showPuzzle(1);
}

// Show specific puzzle
function showPuzzle(puzzleNum) {
    document.querySelectorAll('.puzzle-screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById('puzzle' + puzzleNum).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========== PUZZLE 1: WORD SCRAMBLE ==========
const scrambleAnswer = 'FOREVER YOURS';

function checkScramble() {
    const input = document.getElementById('scrambleInput').value.toUpperCase().trim();
    const feedback = document.getElementById('scrambleFeedback');

    if (input === scrambleAnswer || input === 'FOREVERYOURS') {
        feedback.textContent = '❤️ Correct! FOREVER YOURS!';
        feedback.className = 'feedback correct show';
        puzzlesSolved[0] = true;
        updateProgress();

        setTimeout(() => {
            showPuzzle(2);
        }, 2000);
    } else {
        feedback.textContent = '❌ Not quite! Try again!';
        feedback.className = 'feedback incorrect show';

        setTimeout(() => {
            feedback.classList.remove('show');
        }, 2000);
    }
}

function showHint(hintType) {
    const hint = document.getElementById(hintType + 'Hint');
    hint.classList.toggle('show');
}

// Allow Enter key for scramble
document.addEventListener('DOMContentLoaded', () => {
    const scrambleInput = document.getElementById('scrambleInput');
    if (scrambleInput) {
        scrambleInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') checkScramble();
        });
    }
});

// ========== PUZZLE 2: SLIDING PICTURE PUZZLE ==========
let puzzleTiles = [];
let emptyTile = 8; // Position of empty tile
let moveCount = 0;
let previewVisible = false;

function initializeSlidingPuzzle() {
    const container = document.getElementById('slidingPuzzle');
    if (!container) return;

    // Create tiles array (0-7 are tiles, 8 is empty)
    puzzleTiles = [0, 1, 2, 3, 4, 5, 6, 7, 8];

    // Shuffle tiles (make solvable)
    shufflePuzzle();

    renderPuzzle();
}

function shufflePuzzle() {
    // Do 100 random valid moves to shuffle
    for (let i = 0; i < 100; i++) {
        const validMoves = getValidMoves();
        const randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];
        swapTiles(emptyTile, randomMove);
    }
}

function getValidMoves() {
    const moves = [];
    const row = Math.floor(emptyTile / 3);
    const col = emptyTile % 3;

    if (row > 0) moves.push(emptyTile - 3); // Up
    if (row < 2) moves.push(emptyTile + 3); // Down
    if (col > 0) moves.push(emptyTile - 1); // Left
    if (col < 2) moves.push(emptyTile + 1); // Right

    return moves;
}

function swapTiles(pos1, pos2) {
    [puzzleTiles[pos1], puzzleTiles[pos2]] = [puzzleTiles[pos2], puzzleTiles[pos1]];
    emptyTile = pos2;
}

function renderPuzzle() {
    const container = document.getElementById('slidingPuzzle');
    container.innerHTML = '';
    container.style.cssText = 'display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; max-width: 400px; margin: 20px auto; background: #E0E0E0; padding: 5px; border-radius: 15px;';

    const tileContent = [
        { bg: 'linear-gradient(135deg, #FF6B9D 0%, #C44569 100%)', emoji: '❤️' },
        { bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', emoji: '💕' },
        { bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', emoji: '💖' },
        { bg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', emoji: '💗' },
        { bg: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', emoji: '💝' },
        { bg: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', emoji: '💞' },
        { bg: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)', emoji: '💓' },
        { bg: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', emoji: '💘' }
    ];

    puzzleTiles.forEach((tileValue, index) => {
        const tile = document.createElement('div');
        tile.style.cssText = 'aspect-ratio: 1; border-radius: 10px; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 3rem; transition: all 0.3s ease; box-shadow: 0 4px 8px rgba(0,0,0,0.2);';

        if (tileValue === 8) {
            // Empty tile
            tile.style.background = 'transparent';
            tile.style.boxShadow = 'none';
            tile.style.cursor = 'default';
        } else {
            tile.style.background = tileContent[tileValue].bg;
            tile.textContent = tileContent[tileValue].emoji;
            tile.onclick = () => moveTile(index);
            tile.onmouseover = () => {
                if (getValidMoves().includes(index)) {
                    tile.style.transform = 'scale(1.05)';
                }
            };
            tile.onmouseout = () => {
                tile.style.transform = 'scale(1)';
            };
        }

        container.appendChild(tile);
    });
}

function moveTile(position) {
    if (!getValidMoves().includes(position)) return;

    swapTiles(emptyTile, position);
    moveCount++;
    document.getElementById('moveCount').textContent = moveCount;
    renderPuzzle();

    // Check if solved
    if (checkPuzzleSolved()) {
        setTimeout(() => {
            puzzlesSolved[1] = true;
            updateProgress();
            showPuzzle(3);
        }, 500);
    }
}

function checkPuzzleSolved() {
    for (let i = 0; i < 8; i++) {
        if (puzzleTiles[i] !== i) return false;
    }
    return puzzleTiles[8] === 8;
}

function togglePreview() {
    previewVisible = !previewVisible;
    const preview = document.getElementById('previewImage');
    preview.style.display = previewVisible ? 'block' : 'none';
}

// ========== PUZZLE 3: SECRET CODE ==========
function checkCode() {
    const input = document.getElementById('codeInput').value.toUpperCase().trim();
    const answer = 'YOU ARE MY EVERYTHING';
    const feedback = document.getElementById('codeFeedback');

    if (input === answer || input === 'YOUAREMYEVERYTHING') {
        feedback.textContent = '❤️ Decoded! YOU ARE MY EVERYTHING!';
        feedback.className = 'feedback correct show';
        puzzlesSolved[2] = true;
        updateProgress();

        setTimeout(() => {
            showPuzzle(4);
        }, 2000);
    } else {
        feedback.textContent = '❌ Not quite! Check your decoding!';
        feedback.className = 'feedback incorrect show';

        setTimeout(() => {
            feedback.classList.remove('show');
        }, 2000);
    }
}

// Allow Enter key for code
document.addEventListener('DOMContentLoaded', () => {
    const codeInput = document.getElementById('codeInput');
    if (codeInput) {
        codeInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') checkCode();
        });
    }
});

// ========== PUZZLE 4: MAZE ==========
let mazePlayer = { x: 0, y: 0 };
let mazeCanvas, mazeCtx;
const cellSize = 35;
const mazeGrid = [
    [0, 1, 0, 0, 0, 1, 0, 0],
    [0, 1, 0, 1, 0, 1, 0, 1],
    [0, 0, 0, 1, 0, 0, 0, 1],
    [1, 1, 0, 1, 1, 1, 0, 1],
    [0, 0, 0, 0, 0, 1, 0, 0],
    [0, 1, 1, 1, 0, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 0, 1, 1, 1, 0, 2] // 2 is the goal (heart)
];

function initializeMaze() {
    mazeCanvas = document.getElementById('mazeCanvas');
    if (!mazeCanvas) return;

    mazeCanvas.width = mazeGrid[0].length * cellSize;
    mazeCanvas.height = mazeGrid.length * cellSize;
    mazeCtx = mazeCanvas.getContext('2d');

    drawMaze();

    // Keyboard controls
    document.addEventListener('keydown', handleMazeKeyboard);

    // Touch controls for mobile
    let touchStartX = 0;
    let touchStartY = 0;

    mazeCanvas.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });

    mazeCanvas.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;

        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;

        if (Math.abs(deltaX) > Math.abs(deltaY)) {
            movePlayer(deltaX > 0 ? 'right' : 'left');
        } else {
            movePlayer(deltaY > 0 ? 'down' : 'up');
        }
    });
}

function drawMaze() {
    mazeCtx.clearRect(0, 0, mazeCanvas.width, mazeCanvas.height);

    // Draw grid
    for (let y = 0; y < mazeGrid.length; y++) {
        for (let x = 0; x < mazeGrid[y].length; x++) {
            if (mazeGrid[y][x] === 1) {
                // Wall
                mazeCtx.fillStyle = '#9C27B0';
                mazeCtx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
            } else if (mazeGrid[y][x] === 0) {
                // Path
                mazeCtx.fillStyle = '#F3E5F5';
                mazeCtx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
            } else if (mazeGrid[y][x] === 2) {
                // Goal
                mazeCtx.fillStyle = '#FFE0F0';
                mazeCtx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
                mazeCtx.font = '30px Arial';
                mazeCtx.textAlign = 'center';
                mazeCtx.textBaseline = 'middle';
                mazeCtx.fillText('❤️', x * cellSize + cellSize / 2, y * cellSize + cellSize / 2);
            }

            // Grid lines
            mazeCtx.strokeStyle = '#E0E0E0';
            mazeCtx.strokeRect(x * cellSize, y * cellSize, cellSize, cellSize);
        }
    }

    // Draw player
    mazeCtx.font = '30px Arial';
    mazeCtx.textAlign = 'center';
    mazeCtx.textBaseline = 'middle';
    mazeCtx.fillText('😊', mazePlayer.x * cellSize + cellSize / 2, mazePlayer.y * cellSize + cellSize / 2);
}

function movePlayer(direction) {
    let newX = mazePlayer.x;
    let newY = mazePlayer.y;

    switch (direction) {
        case 'up': newY--; break;
        case 'down': newY++; break;
        case 'left': newX--; break;
        case 'right': newX++; break;
    }

    // Check bounds
    if (newX < 0 || newX >= mazeGrid[0].length || newY < 0 || newY >= mazeGrid.length) {
        return;
    }

    // Check if wall
    if (mazeGrid[newY][newX] === 1) {
        return;
    }

    // Move player
    mazePlayer.x = newX;
    mazePlayer.y = newY;

    // Check if reached goal
    if (mazeGrid[newY][newX] === 2) {
        puzzlesSolved[3] = true;
        updateProgress();

        setTimeout(() => {
            showPuzzle(5);
        }, 500);
    }

    drawMaze();
}

function handleMazeKeyboard(e) {
    if (!document.getElementById('puzzle4').classList.contains('active')) return;

    switch (e.key) {
        case 'ArrowUp': movePlayer('up'); break;
        case 'ArrowDown': movePlayer('down'); break;
        case 'ArrowLeft': movePlayer('left'); break;
        case 'ArrowRight': movePlayer('right'); break;
    }
}

// ========== PUZZLE 5: RIDDLE ==========
function checkRiddle(answer) {
    const feedback = document.getElementById('riddleFeedback');

    if (answer === 'photo') {
        feedback.textContent = '❤️ Perfect! A photo captures our memories forever!';
        feedback.className = 'feedback correct show';
        puzzlesSolved[4] = true;
        updateProgress();

        setTimeout(() => {
            showPuzzle(6);
        }, 2000);
    } else {
        feedback.textContent = '❌ Not quite! Think about what captures moments!';
        feedback.className = 'feedback incorrect show';

        setTimeout(() => {
            feedback.classList.remove('show');
        }, 2000);
    }
}

// ========== PUZZLE 6: JIGSAW PICTURE PUZZLE ==========
let jigsawCanvas, jigsawCtx;
let previewCanvas, previewCtx;
let jigsawImage = new Image();
let jigsawPieces = [];
let jigsawSlots = [];
let piecesPlaced = 0;
let draggedPiece = null;
let jigsawPreviewVisible = false;

function initializeJigsaw() {
    jigsawCanvas = document.getElementById('jigsawCanvas');
    previewCanvas = document.getElementById('previewCanvas');

    if (!jigsawCanvas || !previewCanvas) return;

    jigsawCtx = jigsawCanvas.getContext('2d');
    previewCtx = previewCanvas.getContext('2d');

    // Create a beautiful heart image using canvas
    createHeartImage();
}

function createHeartImage() {
    // Create an offscreen canvas to draw the heart
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = 300;
    tempCanvas.height = 300;
    const tempCtx = tempCanvas.getContext('2d');

    // Gradient background
    const gradient = tempCtx.createLinearGradient(0, 0, 300, 300);
    gradient.addColorStop(0, '#FF6B9D');
    gradient.addColorStop(0.5, '#C44569');
    gradient.addColorStop(1, '#764ba2');
    tempCtx.fillStyle = gradient;
    tempCtx.fillRect(0, 0, 300, 300);

    // Draw a big heart
    tempCtx.fillStyle = '#FF1744';
    tempCtx.beginPath();
    const centerX = 150;
    const centerY = 140;
    const size = 80;

    // Heart shape
    tempCtx.moveTo(centerX, centerY + size * 0.3);
    tempCtx.bezierCurveTo(
        centerX, centerY,
        centerX - size * 0.5, centerY - size * 0.5,
        centerX - size, centerY - size * 0.3
    );
    tempCtx.bezierCurveTo(
        centerX - size * 1.3, centerY,
        centerX - size * 1.3, centerY + size * 0.3,
        centerX - size, centerY + size * 0.6
    );
    tempCtx.bezierCurveTo(
        centerX - size * 0.5, centerY + size,
        centerX, centerY + size * 1.3,
        centerX, centerY + size * 1.5
    );
    tempCtx.bezierCurveTo(
        centerX, centerY + size * 1.3,
        centerX + size * 0.5, centerY + size,
        centerX + size, centerY + size * 0.6
    );
    tempCtx.bezierCurveTo(
        centerX + size * 1.3, centerY + size * 0.3,
        centerX + size * 1.3, centerY,
        centerX + size, centerY - size * 0.3
    );
    tempCtx.bezierCurveTo(
        centerX + size * 0.5, centerY - size * 0.5,
        centerX, centerY,
        centerX, centerY + size * 0.3
    );
    tempCtx.fill();

    // Add decorative elements
    tempCtx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    for (let i = 0; i < 20; i++) {
        tempCtx.beginPath();
        tempCtx.arc(
            Math.random() * 300,
            Math.random() * 300,
            Math.random() * 10 + 2,
            0,
            Math.PI * 2
        );
        tempCtx.fill();
    }

    // Add text
    tempCtx.fillStyle = 'white';
    tempCtx.font = 'bold 40px Poppins';
    tempCtx.textAlign = 'center';
    tempCtx.textBaseline = 'middle';
    tempCtx.fillText('I ❤️ YOU', 150, 240);

    // Convert to image
    jigsawImage.src = 'jas-web.jpg';
    jigsawImage.onload = function () {
        setupJigsawPuzzle();
    };
}

function setupJigsawPuzzle() {
    // Draw preview - scale the image to fit 300x300
    const scale = Math.min(300 / jigsawImage.width, 300 / jigsawImage.height);
    const scaledWidth = jigsawImage.width * scale;
    const scaledHeight = jigsawImage.height * scale;
    const offsetX = (300 - scaledWidth) / 2;
    const offsetY = (300 - scaledHeight) / 2;

    // Clear and fill preview canvas with background
    previewCtx.fillStyle = '#E0E0E0';
    previewCtx.fillRect(0, 0, 300, 300);
    previewCtx.drawImage(jigsawImage, offsetX, offsetY, scaledWidth, scaledHeight);

    // Initialize board (empty slots)
    jigsawSlots = Array(9).fill(null);

    // Create pieces (3x3 grid)
    const pieceWidth = 100;
    const pieceHeight = 100;
    const piecesContainer = document.getElementById('piecesArea');
    piecesContainer.innerHTML = '';
    piecesContainer.style.cssText = 'display: flex; flex-wrap: wrap; gap: 15px; justify-content: center; margin-top: 20px;';

    // Create array of piece positions
    const positions = [];
    for (let i = 0; i < 9; i++) {
        positions.push(i);
    }

    // Shuffle positions
    for (let i = positions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [positions[i], positions[j]] = [positions[j], positions[i]];
    }

    // Create a temporary canvas with the scaled image
    const scaledCanvas = document.createElement('canvas');
    scaledCanvas.width = 300;
    scaledCanvas.height = 300;
    const scaledCtx = scaledCanvas.getContext('2d');
    scaledCtx.fillStyle = '#E0E0E0';
    scaledCtx.fillRect(0, 0, 300, 300);
    scaledCtx.drawImage(jigsawImage, offsetX, offsetY, scaledWidth, scaledHeight);

    // Create draggable pieces from the scaled image
    positions.forEach((correctPos, index) => {
        const row = Math.floor(correctPos / 3);
        const col = correctPos % 3;

        // Create canvas for this piece
        const pieceCanvas = document.createElement('canvas');
        pieceCanvas.width = pieceWidth;
        pieceCanvas.height = pieceHeight;
        pieceCanvas.className = 'jigsaw-piece';
        pieceCanvas.dataset.correctPosition = correctPos;
        pieceCanvas.style.cssText = 'cursor: move; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.2); transition: transform 0.2s;';

        const pieceCtx = pieceCanvas.getContext('2d');
        // Draw from the scaled canvas instead of the original image
        pieceCtx.drawImage(
            scaledCanvas,
            col * pieceWidth, row * pieceHeight,
            pieceWidth, pieceHeight,
            0, 0,
            pieceWidth, pieceHeight
        );

        // Make draggable
        pieceCanvas.draggable = true;
        pieceCanvas.addEventListener('dragstart', handlePieceDragStart);
        pieceCanvas.addEventListener('dragend', handlePieceDragEnd);
        pieceCanvas.addEventListener('mouseover', () => {
            if (!pieceCanvas.classList.contains('placed')) {
                pieceCanvas.style.transform = 'scale(1.1)';
            }
        });
        pieceCanvas.addEventListener('mouseout', () => {
            pieceCanvas.style.transform = 'scale(1)';
        });

        // Touch events
        pieceCanvas.addEventListener('touchstart', handlePieceTouchStart);
        pieceCanvas.addEventListener('touchmove', handlePieceTouchMove);
        pieceCanvas.addEventListener('touchend', handlePieceTouchEnd);

        piecesContainer.appendChild(pieceCanvas);
    });

    // Make canvas droppable
    jigsawCanvas.addEventListener('dragover', handleCanvasDragOver);
    jigsawCanvas.addEventListener('drop', handleCanvasDrop);
    jigsawCanvas.addEventListener('click', handleCanvasClick);

    drawJigsawBoard();
}

function drawJigsawBoard() {
    jigsawCtx.fillStyle = '#E0E0E0';
    jigsawCtx.fillRect(0, 0, 300, 300);

    // Draw grid lines
    jigsawCtx.strokeStyle = '#999';
    jigsawCtx.lineWidth = 2;
    for (let i = 1; i < 3; i++) {
        jigsawCtx.beginPath();
        jigsawCtx.moveTo(i * 100, 0);
        jigsawCtx.lineTo(i * 100, 300);
        jigsawCtx.stroke();

        jigsawCtx.beginPath();
        jigsawCtx.moveTo(0, i * 100);
        jigsawCtx.lineTo(300, i * 100);
        jigsawCtx.stroke();
    }

    // Draw placed pieces
    jigsawSlots.forEach((piece, index) => {
        if (piece !== null) {
            const row = Math.floor(index / 3);
            const col = index % 3;
            jigsawCtx.drawImage(piece, col * 100, row * 100, 100, 100);
        }
    });
}

function handlePieceDragStart(e) {
    if (e.target.classList.contains('placed')) return;
    draggedPiece = e.target;
    e.dataTransfer.effectAllowed = 'move';
}

function handlePieceDragEnd(e) {
    draggedPiece = null;
}

function handleCanvasDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}

function handleCanvasDrop(e) {
    e.preventDefault();
    if (!draggedPiece) return;

    placePieceOnBoard(draggedPiece, e);
}

function handleCanvasClick(e) {
    const selectedPiece = document.querySelector('.jigsaw-piece.selected');
    if (selectedPiece) {
        placePieceOnBoard(selectedPiece, e);
    }
}

function placePieceOnBoard(piece, e) {
    if (piece.classList.contains('placed')) return;

    const rect = jigsawCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const col = Math.floor(x / 100);
    const row = Math.floor(y / 100);
    const slotIndex = row * 3 + col;

    const correctPosition = parseInt(piece.dataset.correctPosition);

    if (slotIndex === correctPosition && jigsawSlots[slotIndex] === null) {
        // Correct placement
        jigsawSlots[slotIndex] = piece;
        piece.style.opacity = '0.5';
        piece.classList.add('placed');
        piece.classList.remove('selected');
        piece.style.cursor = 'not-allowed';

        piecesPlaced++;
        document.getElementById('piecesPlaced').textContent = piecesPlaced;

        drawJigsawBoard();

        if (piecesPlaced === 9) {
            setTimeout(() => {
                puzzlesSolved[5] = true;
                updateProgress();
                showFinalMessage();
            }, 500);
        }
    }
}

// Touch handling
let selectedTouchPiece = null;

function handlePieceTouchStart(e) {
    e.preventDefault();
    if (e.target.classList.contains('placed')) return;

    // Deselect all
    document.querySelectorAll('.jigsaw-piece').forEach(p => p.classList.remove('selected'));
    // Select this one
    e.target.classList.add('selected');
    e.target.style.border = '3px solid var(--primary)';
    selectedTouchPiece = e.target;
}

function handlePieceTouchMove(e) {
    e.preventDefault();
}

function handlePieceTouchEnd(e) {
    e.preventDefault();
    if (!selectedTouchPiece) return;

    const touch = e.changedTouches[0];
    const rect = jigsawCanvas.getBoundingClientRect();

    // Check if touch is over canvas
    if (touch.clientX >= rect.left && touch.clientX <= rect.right &&
        touch.clientY >= rect.top && touch.clientY <= rect.bottom) {
        placePieceOnBoard(selectedTouchPiece, {
            clientX: touch.clientX,
            clientY: touch.clientY
        });
    }

    selectedTouchPiece.style.border = 'none';
}

function toggleJigsawPreview() {
    jigsawPreviewVisible = !jigsawPreviewVisible;
    const preview = document.getElementById('jigsawPreview');
    preview.style.display = jigsawPreviewVisible ? 'block' : 'none';
}

// ========== FINAL MESSAGE ==========
function showFinalMessage() {
    document.querySelectorAll('.puzzle-screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById('finalMessage').classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Trigger heart explosion
    setTimeout(explodeHearts, 500);
}

function explodeHearts() {
    const container = document.getElementById('heartsExplosion');
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝', '💞', '💘'];

    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.fontSize = '2rem';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';

            const angle = (Math.PI * 2 * i) / 30;
            const distance = 200 + Math.random() * 100;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;

            heart.style.animation = `explodeHeart 1.5s ease-out forwards`;
            heart.style.setProperty('--tx', tx + 'px');
            heart.style.setProperty('--ty', ty + 'px');

            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 1500);
        }, i * 50);
    }
}

// Add explosion animation
const explosionStyle = document.createElement('style');
explosionStyle.textContent = `
    @keyframes explodeHeart {
        0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(explosionStyle);

// ========== RESTART ==========
function restartPuzzles() {
    // Reset state
    currentPuzzle = 0;
    puzzlesSolved = [false, false, false, false, false, false];
    moveCount = 0;
    piecesPlaced = 0;
    mazePlayer = { x: 0, y: 0 };

    // Reset inputs
    document.getElementById('scrambleInput').value = '';
    document.getElementById('codeInput').value = '';
    document.getElementById('moveCount').textContent = '0';

    // Reinitialize games
    initializeSlidingPuzzle();
    initializeMaze();
    initializeJigsaw();

    // Update progress
    updateProgress();

    // Show welcome
    document.querySelectorAll('.puzzle-screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById('welcome').classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}