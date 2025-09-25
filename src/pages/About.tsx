"use client";

import * as React from "react";
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { ArrowLeft, Users, Code, Gamepad2 } from "lucide-react";

const About: React.FC = () => {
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
              <BreadcrumbLink>About</BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex items-center mb-6">
          <Button variant="ghost" onClick={() => router.history.back()} className="mr-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <h1 className="text-3xl font-bold">About Snake Game</h1>
        </div>

        <section className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Gamepad2 className="mr-2 h-5 w-5" />
                Our Story
              </CardTitle>
              <CardDescription>
                Inspired by the classic Nokia game, we've reimagined Snake with modern web technologies for seamless play across devices. Our mission is to bring joy through simple, addictive gameplay.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Launched in 2024, this app combines nostalgia with premium UI design using React, Tailwind CSS, and shadcn/ui. Play, compete on leaderboards, and enjoy responsive controls.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Code className="mr-2 h-5 w-5" />
                Features
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-gray-600 flex items-center">
                • Real-time scoring and growth mechanics
              </p>
              <p className="text-sm text-gray-600 flex items-center">
                • Keyboard controls with collision detection
              </p>
              <p className="text-sm text-gray-600 flex items-center">
                • High scores leaderboard with mock data
              </p>
              <p className="text-sm text-gray-600 flex items-center">
                • Fully responsive design for all screens
              </p>
            </CardContent>
          </Card>
        </section>

        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="mr-2 h-5 w-5" />
              Our Team
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <span className="text-white font-bold">JD</span>
                </div>
                <h3 className="font-medium">Jordan Dev</h3>
                <p className="text-sm text-gray-600">Lead Developer</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <span className="text-white font-bold">SK</span>
                </div>
                <h3 className="font-medium">Sarah Kim</h3>
                <p className="text-sm text-gray-600">UI/UX Designer</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <span className="text-white font-bold">AM</span>
                </div>
                <h3 className="font-medium">Alex Morales</h3>
                <p className="text-sm text-gray-600">Game Logic Expert</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default About;