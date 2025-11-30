import { useEffect, useRef, useState, useCallback } from 'react';
import Footer from '../../components/Footer';
import { Info } from 'lucide-react';

const COLS = 10;
const ROWS = 20;
const BLOCK_SIZE = 28;

const SHAPES = [
  { shape: [[1,1,1,1]], color: '#00F0F0' },
  { shape: [[1,0,0],[1,1,1]], color: '#0000F0' },
  { shape: [[0,0,1],[1,1,1]], color: '#F0A000' },
  { shape: [[1,1],[1,1]], color: '#F0F000' },
  { shape: [[0,1,1],[1,1,0]], color: '#00F000' },
  { shape: [[1,1,1],[0,1,0]], color: '#A000F0' },
  { shape: [[1,1,0],[0,1,1]], color: '#F00000' }
];

interface Piece {
  shape: number[][];
  color: string;
  x: number;
  y: number;
}

function TetrisPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boardRef = useRef<string[][]>(Array.from({ length: ROWS }, () => Array(COLS).fill('')));
  const pieceRef = useRef<Piece | null>(null);
  const nextPieceRef = useRef<Piece | null>(null);
  const [score, setScore] = useState(0);
  const [lines, setLines] = useState(0);
  const [level, setLevel] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const gameLoopRef = useRef<number>();
  const dropCounterRef = useRef(0);
  const lastTimeRef = useRef(0);

  const createPiece = useCallback((): Piece => {
    const template = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    return {
      shape: template.shape.map(row => [...row]),
      color: template.color,
      x: Math.floor(COLS / 2) - Math.floor(template.shape[0].length / 2),
      y: 0
    };
  }, []);

  const drawBlock = useCallback((ctx: CanvasRenderingContext2D, x: number, y: number, color: string) => {
    const px = x * BLOCK_SIZE;
    const py = y * BLOCK_SIZE;

    ctx.fillStyle = color;
    ctx.fillRect(px, py, BLOCK_SIZE, BLOCK_SIZE);

    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.strokeRect(px, py, BLOCK_SIZE, BLOCK_SIZE);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.fillRect(px + 2, py + 2, BLOCK_SIZE / 3, BLOCK_SIZE / 3);
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        if (boardRef.current[row][col]) {
          drawBlock(ctx, col, row, boardRef.current[row][col]);
        }
      }
    }

    if (pieceRef.current) {
      const piece = pieceRef.current;
      piece.shape.forEach((row, y) => {
        row.forEach((value, x) => {
          if (value) {
            drawBlock(ctx, piece.x + x, piece.y + y, piece.color);
          }
        });
      });
    }
  }, [drawBlock]);

  const collision = useCallback((piece: Piece, offsetX = 0, offsetY = 0): boolean => {
    for (let y = 0; y < piece.shape.length; y++) {
      for (let x = 0; x < piece.shape[y].length; x++) {
        if (piece.shape[y][x]) {
          const newX = piece.x + x + offsetX;
          const newY = piece.y + y + offsetY;
          if (newX < 0 || newX >= COLS || newY >= ROWS) return true;
          if (newY >= 0 && boardRef.current[newY][newX]) return true;
        }
      }
    }
    return false;
  }, []);

  const merge = useCallback(() => {
    if (!pieceRef.current) return;
    const piece = pieceRef.current;
    piece.shape.forEach((row, y) => {
      row.forEach((value, x) => {
        if (value) {
          const boardY = piece.y + y;
          const boardX = piece.x + x;
          if (boardY >= 0) {
            boardRef.current[boardY][boardX] = piece.color;
          }
        }
      });
    });
  }, []);

  const clearLines = useCallback(() => {
    let linesCleared = 0;
    for (let row = ROWS - 1; row >= 0; row--) {
      if (boardRef.current[row].every(cell => cell !== '')) {
        boardRef.current.splice(row, 1);
        boardRef.current.unshift(Array(COLS).fill(''));
        linesCleared++;
        row++;
      }
    }
    if (linesCleared > 0) {
      setLines(prev => {
        const newLines = prev + linesCleared;
        setLevel(Math.floor(newLines / 10));
        return newLines;
      });
      const points = [0, 40, 100, 300, 1200][linesCleared] * (level + 1);
      setScore(prev => prev + points);
    }
  }, [level]);

  const rotate = useCallback(() => {
    if (!pieceRef.current || gameOver || isPaused) return;
    const piece = pieceRef.current;
    const rotated = piece.shape[0].map((_, i) =>
      piece.shape.map(row => row[i]).reverse()
    );
    const originalShape = piece.shape;
    piece.shape = rotated;

    if (collision(piece)) {
      if (!collision(piece, -1, 0)) piece.x--;
      else if (!collision(piece, 1, 0)) piece.x++;
      else piece.shape = originalShape;
    }
    draw();
  }, [collision, draw, gameOver, isPaused]);

  const move = useCallback((dir: number) => {
    if (!pieceRef.current || gameOver || isPaused) return;
    if (!collision(pieceRef.current, dir, 0)) {
      pieceRef.current.x += dir;
      draw();
    }
  }, [collision, draw, gameOver, isPaused]);

  const drop = useCallback(() => {
    if (!pieceRef.current || gameOver || isPaused) return;
    if (!collision(pieceRef.current, 0, 1)) {
      pieceRef.current.y++;
      draw();
    } else {
      merge();
      clearLines();
      if (nextPieceRef.current) {
        pieceRef.current = nextPieceRef.current;
        nextPieceRef.current = createPiece();
      }
      if (collision(pieceRef.current)) {
        setGameOver(true);
      }
      draw();
    }
  }, [collision, draw, merge, clearLines, createPiece, gameOver, isPaused]);

  const hardDrop = useCallback(() => {
    if (!pieceRef.current || gameOver || isPaused) return;
    while (!collision(pieceRef.current, 0, 1)) {
      pieceRef.current.y++;
      setScore(prev => prev + 2);
    }
    drop();
  }, [collision, drop, gameOver, isPaused]);

  const resetGame = useCallback(() => {
    boardRef.current = Array.from({ length: ROWS }, () => Array(COLS).fill(''));
    pieceRef.current = createPiece();
    nextPieceRef.current = createPiece();
    setScore(0);
    setLines(0);
    setLevel(0);
    setGameOver(false);
    setIsPaused(false);
    dropCounterRef.current = 0;
    lastTimeRef.current = 0;
  }, [createPiece]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameOver) return;

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          move(-1);
          break;
        case 'ArrowRight':
          e.preventDefault();
          move(1);
          break;
        case 'ArrowDown':
          e.preventDefault();
          drop();
          break;
        case 'ArrowUp':
          e.preventDefault();
          rotate();
          break;
        case ' ':
          e.preventDefault();
          hardDrop();
          break;
        case 'p':
        case 'P':
          e.preventDefault();
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameOver, move, drop, rotate, hardDrop]);

  useEffect(() => {
    pieceRef.current = createPiece();
    nextPieceRef.current = createPiece();
    draw();

    const gameLoop = (time: number) => {
      if (gameOver || isPaused) {
        gameLoopRef.current = requestAnimationFrame(gameLoop);
        return;
      }

      const deltaTime = time - lastTimeRef.current;
      lastTimeRef.current = time;
      dropCounterRef.current += deltaTime;

      const dropInterval = 1000 - (level * 100);
      if (dropCounterRef.current > dropInterval) {
        drop();
        dropCounterRef.current = 0;
      }

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [createPiece, draw, drop, level, gameOver, isPaused]);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6">
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-2">
              <span className="bg-gradient-to-r from-[#564090] via-[#e74c3c] to-[#2ecc71] bg-clip-text text-transparent">
                TETRIS
              </span>
            </h1>
          </div>

          <div className="mb-6 bg-gradient-to-r from-blue-900/40 to-blue-800/40 border-2 border-blue-500 rounded-lg p-4 backdrop-blur">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
              <div className="text-gray-200">
                <h3 className="font-bold text-base text-blue-300 mb-2">Tetris & Mental Health</h3>
                <p className="text-xs sm:text-sm leading-relaxed mb-2">
                  Research published in <em>Molecular Psychiatry</em> by Karolinska Institutet and Oxford University shows that playing Tetris within six hours of a traumatic event can significantly reduce post-traumatic stress symptoms and intrusive memories (flashbacks).
                </p>
                <p className="text-xs sm:text-sm leading-relaxed">
                  Harm reduction workers often face traumatic situations. This simple game can be a valuable tool for self-care and mental health support.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 justify-center items-start">
            <div className="bg-black p-4 sm:p-6 rounded-lg border-4 border-[#564090] shadow-2xl">
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <div className="flex flex-col gap-4">
                  <div className="bg-gray-900 p-3 rounded border-2 border-gray-700 min-w-[120px]">
                    <h3 className="text-white font-bold text-xs mb-2 text-center">SCORE</h3>
                    <p className="text-2xl font-black text-[#00F0F0] text-center font-mono">{score.toString().padStart(6, '0')}</p>
                  </div>

                  <div className="bg-gray-900 p-3 rounded border-2 border-gray-700">
                    <h3 className="text-white font-bold text-xs mb-2 text-center">LINES</h3>
                    <p className="text-2xl font-black text-[#F0F000] text-center font-mono">{lines.toString().padStart(3, '0')}</p>
                  </div>

                  <div className="bg-gray-900 p-3 rounded border-2 border-gray-700">
                    <h3 className="text-white font-bold text-xs mb-2 text-center">LEVEL</h3>
                    <p className="text-2xl font-black text-[#00F000] text-center font-mono">{level.toString().padStart(2, '0')}</p>
                  </div>
                </div>

                <div className="relative">
                  <canvas
                    ref={canvasRef}
                    width={COLS * BLOCK_SIZE}
                    height={ROWS * BLOCK_SIZE}
                    className="border-4 border-gray-700 rounded"
                  />

                  {gameOver && (
                    <div className="absolute inset-0 bg-black/95 flex items-center justify-center rounded">
                      <div className="text-center p-6">
                        <h2 className="text-3xl font-black text-red-500 mb-4 font-mono">GAME OVER</h2>
                        <p className="text-white mb-2 font-mono">Score: {score}</p>
                        <p className="text-gray-400 mb-6 font-mono">Lines: {lines}</p>
                        <button
                          onClick={resetGame}
                          className="bg-gradient-to-r from-[#564090] to-[#e74c3c] text-white font-bold py-3 px-8 rounded hover:scale-105 transition-transform"
                        >
                          NEW GAME
                        </button>
                      </div>
                    </div>
                  )}

                  {isPaused && !gameOver && (
                    <div className="absolute inset-0 bg-black/80 flex items-center justify-center rounded">
                      <h2 className="text-4xl font-black text-yellow-400 font-mono">PAUSED</h2>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 bg-gray-900/70 p-3 rounded border border-gray-700">
                <h3 className="text-white font-bold mb-2 text-center text-xs">CONTROLS</h3>
                <div className="grid grid-cols-2 gap-2 text-gray-300 text-xs font-mono">
                  <div><span className="text-[#00F0F0]">←→</span> Move</div>
                  <div><span className="text-[#00F0F0]">↑</span> Rotate</div>
                  <div><span className="text-[#00F0F0]">↓</span> Down</div>
                  <div><span className="text-[#00F0F0]">SPACE</span> Drop</div>
                  <div className="col-span-2 text-center"><span className="text-[#00F0F0]">P</span> Pause</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-500 text-xs sm:text-sm">
              Take care of yourself. Your mental health matters.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default TetrisPage;
