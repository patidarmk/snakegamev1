"use client";

import * as React from "react";
import { useSnakeGame } from "@/hooks/useSnakeGame";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const BOARD_SIZE = 20;
const CELL_SIZE = "20px";

const SnakeBoard: React.FC = () => {
  const {
    snake,
    food,
    direction,
    score,
    gameOver,
    setDirection,
    resetGame,
    moveSnake,
  } = useSnakeGame(BOARD_SIZE);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameOver) return;
      switch (e.key) {
        case "ArrowUp":
          if (direction !== "down") setDirection("up");
          break;
        case "ArrowDown":
          if (direction !== "up") setDirection("down");
          break;
        case "ArrowLeft":
          if (direction !== "right") setDirection("left");
          break;
        case "ArrowRight":
          if (direction !== "left") setDirection("right");
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const interval = setInterval(moveSnake, 150);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearInterval(interval);
    };
  }, [direction, gameOver, moveSnake, setDirection]);

  return (
    <Card className="w-full max-w-md mx-auto bg-white/80 backdrop-blur-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">Snake Game</CardTitle>
        <p className="text-sm text-gray-600">Use arrow keys to move. Eat food to grow!</p>
        <div className="text-xl font-semibold text-green-600">Score: {score}</div>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-4">
        <div
          className="grid border-2 border-gray-300 rounded-lg bg-gray-100"
          style={{
            gridTemplateColumns: `repeat(${BOARD_SIZE}, ${CELL_SIZE})`,
            gridTemplateRows: `repeat(${BOARD_SIZE}, ${CELL_SIZE})`,
            gap: "1px",
          }}
        >
          {Array.from({ length: BOARD_SIZE * BOARD_SIZE }).map((_, index) => {
            const x = index % BOARD_SIZE;
            const y = Math.floor(index / BOARD_SIZE);
            const isSnake = snake.some(([sx, sy]) => sx === x && sy === y);
            const isFood = food[0] === x && food[1] === y;
            return (
              <div
                key={index}
                className={cn(
                  "w-full h-full transition-colors",
                  isSnake && "bg-green-600",
                  isFood && "bg-red-500 rounded-full",
                  !isSnake && !isFood && "bg-white"
                )}
              />
            );
          })}
        </div>
        {gameOver && (
          <div className="text-center space-y-2">
            <p className="text-lg font-semibold text-red-600">Game Over!</p>
            <p className="text-sm text-gray-600">Final Score: {score}</p>
            <Button onClick={resetGame} className="bg-green-600 hover:bg-green-700">
              Play Again
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SnakeBoard;