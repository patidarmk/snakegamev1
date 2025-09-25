"use client";

import * as React from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Gamepad2 } from "lucide-react";
import Header from "@/components/Header";
import { MadeWithApplaa } from "@/components/made-with-applaa";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

const Index: React.FC = () => {
  const navigate = useNavigate();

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
          </BreadcrumbList>
        </Breadcrumb>

        <section className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Classic Snake Game
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Relive the nostalgia with our modern take on the timeless Snake game. Guide your snake to eat food, grow longer, and achieve the highest score without hitting walls or yourself.
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-3 text-lg"
            onClick={() => navigate({ to: "/game" })}
          >
            <Gamepad2 className="mr-2 h-5 w-5" />
            Play Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </section>

        <section className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Easy Controls</CardTitle>
              <CardDescription>Use arrow keys to navigate your snake.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">Simple and intuitive – perfect for quick sessions.</p>
            </CardContent>
          </Card>
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Score & Grow</CardTitle>
              <CardDescription>Eat red food to increase your score and length.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">Challenge yourself to beat the high scores!</p>
            </CardContent>
          </Card>
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Responsive Design</CardTitle>
              <CardDescription>Play on desktop or mobile with smooth performance.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">Built with modern React and Tailwind CSS.</p>
            </CardContent>
          </Card>
        </section>
      </main>
      <footer className="mt-auto">
        <MadeWithApplaa />
      </footer>
    </div>
  );
};

export default Index;