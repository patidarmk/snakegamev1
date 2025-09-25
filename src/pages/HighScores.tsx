"use client";

import * as React from "react";
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import { highScores } from "@/data/highScores";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { ArrowLeft, Trophy } from "lucide-react";

const HighScores: React.FC = () => {
  const navigate = useNavigate();
  const router = useRouter();
  const [sortedScores, setSortedScores] = React.useState(highScores);

  const sortByScore = () => {
    setSortedScores([...sortedScores].sort((a, b) => b.score - a.score));
  };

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
              <BreadcrumbLink>High Scores</BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex items-center mb-6">
          <Button variant="ghost" onClick={() => router.history.back()} className="mr-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <h1 className="text-3xl font-bold flex items-center">
            <Trophy className="mr-2 h-8 w-8 text-yellow-500" />
            High Scores
          </h1>
        </div>

        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              Leaderboard
              <Button variant="outline" onClick={sortByScore}>
                Sort by Score
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Rank</TableHead>
                  <TableHead>Player</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedScores.map((score, index) => (
                  <TableRow key={score.id}>
                    <TableCell className="font-medium">#{index + 1}</TableCell>
                    <TableCell>{score.playerName}</TableCell>
                    <TableCell className="text-green-600 font-semibold">{score.score}</TableCell>
                    <TableCell>{score.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default HighScores;