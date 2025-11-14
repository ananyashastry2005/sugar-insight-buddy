import { useState } from "react";
import { BloodSugarForm } from "@/components/BloodSugarForm";
import { DiabetesResult } from "@/components/DiabetesResult";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Droplet } from "lucide-react";

const Index = () => {
  const [result, setResult] = useState<{ fbs: number; ppbs: number; hba1c: number } | null>(null);

  const handleAnalyze = (fbs: number, ppbs: number, hba1c: number) => {
    setResult({ fbs, ppbs, hba1c });
  };

  const handleReset = () => {
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-bg relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-float" />
      
      <div className="container mx-auto px-4 py-8 md:py-12 relative z-10">
        <header className="text-center mb-12 animate-fade-in-up">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="p-3 bg-primary/10 rounded-2xl shadow-glow hover:shadow-glow hover:scale-110 transition-all duration-300 animate-bounce-in">
              <Droplet className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground bg-gradient-primary bg-clip-text text-transparent">
              Diabetes Screening
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Understand your blood sugar levels and get personalized health insights
          </p>
        </header>

        <main className="flex flex-col items-center justify-center">
          {!result ? (
            <div className="animate-scale-in">
              <BloodSugarForm onAnalyze={handleAnalyze} />
            </div>
          ) : (
            <div className="w-full flex flex-col items-center animate-fade-in">
              <Button
                variant="outline"
                onClick={handleReset}
                className="mb-6 self-start hover:scale-105 transition-transform duration-200 group"
              >
                <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                New Analysis
              </Button>
              <DiabetesResult fbs={result.fbs} ppbs={result.ppbs} hba1c={result.hba1c} />
            </div>
          )}
        </main>

        <footer className="mt-16 text-center text-sm text-muted-foreground">
          <p>Keep track of your health with regular monitoring</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
