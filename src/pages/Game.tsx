"use client";

import * as React from "react";
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import SnakeBoard from "@/components/SnakeBoard";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { ArrowLeft } from "lucide-react";

const Game: React.FC = () => {
  const navigate = useNavigate();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink>Game</BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex items-center mb-6">
          <Button variant="ghost" onClick={() => router.history.back()} className="mr-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <h1 className="text-3xl font-bold">Play Snake</h1>
        </div>

        <Card className="w-full max-w-md mx-auto bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Instructions</CardTitle>
            <CardContent className="pt-0 text-sm text-gray-600 space-y-2">
              <p>• Use arrow keys (↑ ↓ ← →) to control the snake.</p>
              <p>• Eat the red food to grow and score points.</p>
              <p>• Avoid walls and your own tail!</p>
              <p>• Game ends on collision – restart to play again.</p>
            </CardContent>
          </CardHeader>
        </Card>

        <div className="mt-8 flex justify-center">
          <SnakeBoard />
        </div>
      </main>
    </div>
  );
};

export default Game;