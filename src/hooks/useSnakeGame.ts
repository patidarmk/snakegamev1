"use client";

import * as React from "react";

interface UseSnakeGameProps {
  size: number;
}

export function useSnakeGame(size: number) {
  const [snake, setSnake] = React.useState<number[][]>([[10, 10]]);
  const [food, setFood] = React.useState<number[]>([Math.floor(Math.random() * size), Math.floor(Math.random() * size)]);
  const [direction, setDirection] = React.useState<"up" | "down" | "left" | "right">("right");
  const [score, setScore] = React.useState(0);
  const [gameOver, setGameOver] = React.useState(false);

  const moveSnake = React.useCallback(() => {
    if (gameOver) return;

    const head = [...snake[0]];
    switch (direction) {
      case "up":
        head[1] -= 1;
        break;
      case "down":
        head[1] += 1;
        break;
      case "left":
        head[0] -= 1;
        break;
      case "right":
        head[0] += 1;
        break;
    }

    // Check wall collision
    if (head[0] < 0 || head[0] >= size || head[1] < 0 || head[1] >= size) {
      setGameOver(true);
      return;
    }

    // Check self collision
    if (snake.some((segment, index) => index > 0 && segment[0] === head[0] && segment[1] === head[1])) {
      setGameOver(true);
      return;
    }

    let newSnake = [head, ...snake];

    // Check food collision
    if (head[0] === food[0] && head[1] === food[1]) {
      setScore((prev) => prev + 10);
      setFood([Math.floor(Math.random() * size), Math.floor(Math.random() * size)]);
      // Prevent food on snake
      while (snake.some(([sx, sy]) => sx === food[0] && sy === food[1])) {
        setFood([Math.floor(Math.random() * size), Math.floor(Math.random() * size)]);
      }
    } else {
      newSnake = newSnake.slice(0, -1);
    }

    setSnake(newSnake);
  }, [snake, food, direction, size, gameOver]);

  const resetGame = React.useCallback(() => {
    setSnake([[10, 10]]);
    setFood([Math.floor(Math.random() * size), Math.floor(Math.random() * size)]);
    setDirection("right");
    setScore(0);
    setGameOver(false);
  }, [size]);

  return {
    snake,
    food,
    direction,
    score,
    gameOver,
    setDirection,
    resetGame,
    moveSnake,
  };
}