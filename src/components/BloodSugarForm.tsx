import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity } from "lucide-react";

interface BloodSugarFormProps {
  onAnalyze: (fbs: number, ppbs: number, hba1c: number) => void;
}

export const BloodSugarForm = ({ onAnalyze }: BloodSugarFormProps) => {
  const [fbs, setFbs] = useState("");
  const [ppbs, setPpbs] = useState("");
  const [hba1c, setHba1c] = useState("");
  const [errors, setErrors] = useState({ fbs: "", ppbs: "", hba1c: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = { fbs: "", ppbs: "", hba1c: "" };
    let hasError = false;

    const fbsNum = parseFloat(fbs);
    const ppbsNum = parseFloat(ppbs);
    const hba1cNum = parseFloat(hba1c);

    if (!fbs || isNaN(fbsNum) || fbsNum <= 0) {
      newErrors.fbs = "Please enter a valid FBS value";
      hasError = true;
    }

    if (!ppbs || isNaN(ppbsNum) || ppbsNum <= 0) {
      newErrors.ppbs = "Please enter a valid PPBS value";
      hasError = true;
    }

    if (!hba1c || isNaN(hba1cNum) || hba1cNum <= 0 || hba1cNum > 15) {
      newErrors.hba1c = "Please enter a valid HbA1c value (3-15%)";
      hasError = true;
    }

    setErrors(newErrors);

    if (!hasError) {
      onAnalyze(fbsNum, ppbsNum, hba1cNum);
    }
  };

  return (
    <Card className="w-full max-w-lg border-2 shadow-medium hover:shadow-glow transition-all duration-500 hover:scale-[1.02]">
      <CardHeader className="space-y-1 bg-gradient-to-br from-primary/5 to-transparent relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent animate-shimmer" 
             style={{ backgroundSize: "1000px 100%" }} />
        <div className="flex items-center gap-2 relative z-10">
          <div className="p-2 bg-primary/10 rounded-lg hover:rotate-12 transition-transform duration-300">
            <Activity className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold">Blood Sugar Analysis</CardTitle>
        </div>
        <CardDescription className="text-base relative z-10">
          Enter your fasting, post-meal blood sugar and HbA1c levels for analysis
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="fbs" className="text-base font-medium">
              FBS (Fasting Blood Sugar)
            </Label>
            <div className="relative group">
              <Input
                id="fbs"
                type="number"
                step="0.1"
                placeholder="Enter FBS value"
                value={fbs}
                onChange={(e) => setFbs(e.target.value)}
                className="h-12 text-base transition-all duration-300 focus:scale-[1.02] group-hover:border-primary/30"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground transition-all group-hover:text-primary">
                mg/dL
              </span>
            </div>
            {errors.fbs && <p className="text-sm text-destructive">{errors.fbs}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="ppbs" className="text-base font-medium">
              PPBS (Post-Prandial Blood Sugar)
            </Label>
            <div className="relative group">
              <Input
                id="ppbs"
                type="number"
                step="0.1"
                placeholder="Enter PPBS value"
                value={ppbs}
                onChange={(e) => setPpbs(e.target.value)}
                className="h-12 text-base transition-all duration-300 focus:scale-[1.02] group-hover:border-primary/30"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground transition-all group-hover:text-primary">
                mg/dL
              </span>
            </div>
            {errors.ppbs && <p className="text-sm text-destructive">{errors.ppbs}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="hba1c" className="text-base font-medium">
              HbA1c (Hemoglobin A1c)
            </Label>
            <div className="relative group">
              <Input
                id="hba1c"
                type="number"
                step="0.1"
                placeholder="Enter HbA1c value"
                value={hba1c}
                onChange={(e) => setHba1c(e.target.value)}
                className="h-12 text-base transition-all duration-300 focus:scale-[1.02] group-hover:border-primary/30"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground transition-all group-hover:text-primary">
                %
              </span>
            </div>
            {errors.hba1c && <p className="text-sm text-destructive animate-fade-in">{errors.hba1c}</p>}
            <p className="text-xs text-muted-foreground">Normal range: &lt;5.7%</p>
          </div>

          <Button 
            type="submit" 
            className="w-full h-12 text-base font-semibold bg-gradient-primary hover:opacity-90 shadow-soft hover:shadow-glow transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group" 
            size="lg"
          >
            <span className="group-hover:scale-105 inline-block transition-transform">
              Analyze Blood Sugar
            </span>
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
