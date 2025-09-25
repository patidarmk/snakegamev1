"use client";

import * as React from "react";
import { useSnakeGame } from "@/hooks/useSnakeGame";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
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

  const [speed, setSpeed] = React.useState(200); // Default speed in ms (lower = faster)
  const intervalRef = React.useRef<NodeJS.Timeout | null>(null);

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

    // Clear existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // Set new interval with current speed
    intervalRef.current = setInterval(moveSnake, speed);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [direction, gameOver, moveSnake, setDirection, speed]);

  const handleSpeedChange = (value: number[]) => {
    setSpeed(value[0]);
  };

  return (
    <Card className="w-full max-w-md mx-auto bg-white/80 backdrop-blur-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">Snake Game</CardTitle>
        <p className="text-sm text-gray-600">Use arrow keys to move. Eat food to grow!</p>
        <div className="text-xl font-semibold text-green-600">Score: {score}</div>
        
        {/* Speed Settings */}
        <div className="mt-4 space-y-2">
          <Label className="text-left text-sm font-medium">Game Speed ({speed}ms)</Label>
          <Slider
            min={100}
            max={400}
            step={50}
            defaultValue={[200]}
            value={[speed]}
            onValueChange={handleSpeedChange}
            className="w-full"
            aria-label="Game speed slider"
          />
          <p className="text-xs text-gray-500 text-center">
            Lower = Faster | Higher = Slower
          </p>
        </div>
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