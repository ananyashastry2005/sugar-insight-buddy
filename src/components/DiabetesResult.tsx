import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle2, AlertTriangle, TrendingUp, Activity, Calendar, Droplet, Printer } from "lucide-react";

interface DiabetesResultProps {
  fbs: number;
  ppbs: number;
  hba1c: number;
}

type DiabetesLevel = "normal" | "prediabetes" | "diabetes";

const analyzeDiabetes = (fbs: number, ppbs: number, hba1c: number): DiabetesLevel => {
  if (fbs >= 126 || ppbs >= 200 || hba1c >= 6.5) return "diabetes";
  if ((fbs >= 100 && fbs < 126) || (ppbs >= 140 && ppbs < 200) || (hba1c >= 5.7 && hba1c < 6.5)) {
    return "prediabetes";
  }
  return "normal";
};

export const DiabetesResult = ({ fbs, ppbs, hba1c }: DiabetesResultProps) => {
  const navigate = useNavigate();
  const level = analyzeDiabetes(fbs, ppbs, hba1c);

  const handlePrintReport = () => {
    navigate("/print-report", {
      state: { fbs, ppbs, hba1c }
    });
  };

  const getStatusConfig = () => {
    switch (level) {
      case "normal":
        return {
          title: "Normal Blood Sugar",
          description: "Your blood sugar levels are within the healthy range",
          icon: CheckCircle2,
          badgeVariant: "default" as const,
          alertVariant: "default" as const,
          color: "text-success",
          bgColor: "bg-success/10",
        };
      case "prediabetes":
        return {
          title: "Pre-Diabetes Detected",
          description: "Your blood sugar levels indicate pre-diabetes",
          icon: AlertTriangle,
          badgeVariant: "secondary" as const,
          alertVariant: "default" as const,
          color: "text-warning",
          bgColor: "bg-warning/10",
        };
      case "diabetes":
        return {
          title: "Diabetes Detected",
          description: "Your blood sugar levels indicate diabetes",
          icon: AlertCircle,
          badgeVariant: "destructive" as const,
          alertVariant: "destructive" as const,
          color: "text-destructive",
          bgColor: "bg-destructive/10",
        };
    }
  };

  const getControlMessage = () => {
    switch (level) {
      case "normal":
        return "Maintain your healthy lifestyle with regular exercise and balanced diet to keep your blood sugar in the optimal range.";
      case "prediabetes":
        return "Pre-diabetes can be controlled and reversed through lifestyle changes. With proper diet, regular exercise, and weight management, you can prevent progression to diabetes.";
      case "diabetes":
        return "Diabetes requires ongoing management but can be controlled effectively. With medication, lifestyle modifications, and regular monitoring, you can lead a healthy life and prevent complications.";
    }
  };

  const getSymptoms = () => {
    switch (level) {
      case "normal":
        return [];
      case "prediabetes":
        return [
          "Increased thirst",
          "Frequent urination",
          "Increased hunger",
          "Fatigue",
          "Blurred vision",
        ];
      case "diabetes":
        return [
          "Excessive thirst and dry mouth",
          "Frequent urination, especially at night",
          "Unexplained weight loss",
          "Constant fatigue and weakness",
          "Blurred or changing vision",
          "Slow-healing wounds",
          "Frequent infections",
          "Tingling or numbness in hands/feet",
        ];
    }
  };

  const getTreatmentInfo = () => {
    switch (level) {
      case "normal":
        return {
          title: "Prevention Tips",
          points: [
            "Maintain a balanced diet rich in whole grains, vegetables, and lean proteins",
            "Exercise regularly (at least 150 minutes per week)",
            "Keep a healthy weight",
            "Get regular health check-ups",
            "Avoid excessive sugar and processed foods",
          ],
        };
      case "prediabetes":
        return {
          title: "Can It Be Reversed?",
          message: "Yes! Pre-diabetes can be reversed with lifestyle changes.",
          points: [
            "Lose 5-7% of body weight if overweight",
            "Engage in moderate exercise for 30 minutes daily",
            "Follow a low-glycemic index diet",
            "Reduce portion sizes and carbohydrate intake",
            "Get regular blood sugar monitoring",
            "Consider metformin if recommended by doctor",
          ],
        };
      case "diabetes":
        return {
          title: "Can It Be Cured?",
          message: "While diabetes cannot be completely cured, it can be effectively managed and controlled.",
          points: [
            "Take prescribed medications regularly",
            "Monitor blood sugar levels daily",
            "Follow a diabetes-friendly meal plan",
            "Exercise regularly as advised by your doctor",
            "Maintain a healthy weight",
            "Attend regular check-ups with your healthcare team",
            "Manage stress through relaxation techniques",
            "Consider insulin therapy if recommended",
          ],
        };
    }
  };

  const config = getStatusConfig();
  const StatusIcon = config.icon;
  const symptoms = getSymptoms();
  const treatment = getTreatmentInfo();

  return (
    <div className="w-full max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="border-2 shadow-medium hover:shadow-glow transition-all duration-500 hover:scale-[1.01]">
        <CardHeader className={`${config.bgColor} border-b bg-gradient-to-br from-${level === "normal" ? "success" : level === "prediabetes" ? "warning" : "destructive"}/5 to-transparent`}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 ${config.bgColor} rounded-xl`}>
                <StatusIcon className={`h-8 w-8 ${config.color}`} />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold">{config.title}</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">{config.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={config.badgeVariant} className="text-base px-4 py-1 shadow-soft">
                {level === "normal" ? "Normal" : level === "prediabetes" ? "Pre-Diabetes" : "Diabetes"}
              </Badge>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handlePrintReport}
                className="hover:shadow-md transition-all"
              >
                <Printer className="h-4 w-4 mr-2" />
                Print Report
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-gradient-to-br from-primary/5 to-transparent border-2 border-primary/10 hover:border-primary/30 transition-all duration-300 hover:scale-105 hover:shadow-medium group cursor-pointer animate-fade-in">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1 bg-primary/10 rounded-lg group-hover:rotate-12 transition-transform duration-300">
                  <Droplet className="h-4 w-4 text-primary" />
                </div>
                <p className="text-sm font-medium text-foreground">FBS (Fasting)</p>
              </div>
              <p className="text-2xl font-bold">{fbs} <span className="text-base font-normal text-muted-foreground">mg/dL</span></p>
              <p className="text-xs text-muted-foreground mt-1">Normal: &lt;100 mg/dL</p>
            </div>
            <div className="p-4 rounded-lg bg-gradient-to-br from-secondary/5 to-transparent border-2 border-secondary/10 hover:border-secondary/30 transition-all duration-300 hover:scale-105 hover:shadow-medium group cursor-pointer animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1 bg-secondary/10 rounded-lg group-hover:rotate-12 transition-transform duration-300">
                  <Activity className="h-4 w-4 text-secondary" />
                </div>
                <p className="text-sm font-medium text-foreground">PPBS (Post-Meal)</p>
              </div>
              <p className="text-2xl font-bold">{ppbs} <span className="text-base font-normal text-muted-foreground">mg/dL</span></p>
              <p className="text-xs text-muted-foreground mt-1">Normal: &lt;140 mg/dL</p>
            </div>
            <div className="p-4 rounded-lg bg-gradient-to-br from-accent/5 to-transparent border-2 border-accent/10 hover:border-accent/30 transition-all duration-300 hover:scale-105 hover:shadow-medium group cursor-pointer animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1 bg-accent/10 rounded-lg group-hover:rotate-12 transition-transform duration-300">
                  <Calendar className="h-4 w-4 text-accent" />
                </div>
                <p className="text-sm font-medium text-foreground">HbA1c (3-month avg)</p>
              </div>
              <p className="text-2xl font-bold">{hba1c} <span className="text-base font-normal text-muted-foreground">%</span></p>
              <p className="text-xs text-muted-foreground mt-1">Normal: &lt;5.7%</p>
            </div>
          </div>

          <Alert variant={config.alertVariant} className="border-2 shadow-soft hover:shadow-medium transition-all duration-300 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <AlertTitle className="font-semibold text-base mb-2">Control & Management</AlertTitle>
            <AlertDescription className="text-sm leading-relaxed">
              {getControlMessage()}
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      {symptoms.length > 0 && (
        <Card className="border-2 shadow-medium hover:shadow-glow transition-all duration-500 hover:scale-[1.01] animate-slide-in-right">
          <CardHeader className="bg-gradient-to-br from-warning/5 to-transparent relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-warning/5 to-transparent animate-shimmer" 
                 style={{ backgroundSize: "1000px 100%" }} />
            <CardTitle className="text-xl font-bold flex items-center gap-2 relative z-10">
              <div className="p-1.5 bg-warning/10 rounded-lg hover:rotate-12 transition-transform duration-300">
                <AlertCircle className="h-5 w-5 text-warning animate-pulse-glow" />
              </div>
              Warning Signs & Symptoms
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              If these conditions persist, you may experience:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {symptoms.map((symptom, index) => (
                <li 
                  key={index} 
                  className="flex items-start gap-2 p-2 rounded-lg hover:bg-muted/50 transition-all duration-200 hover:translate-x-1 animate-fade-in" 
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <span className="text-warning mt-1">•</span>
                  <span className="text-sm">{symptom}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <Card className="border-2 shadow-medium bg-gradient-to-br from-secondary/5 to-transparent hover:shadow-glow transition-all duration-500 hover:scale-[1.01] animate-slide-in-left">
        <CardHeader className="bg-gradient-to-br from-secondary/10 to-transparent relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-secondary/5 to-transparent animate-shimmer" 
               style={{ backgroundSize: "1000px 100%" }} />
          <div className="flex items-center gap-2 relative z-10">
            <div className="p-1.5 bg-secondary/10 rounded-lg hover:rotate-12 transition-transform duration-300">
              <CheckCircle2 className="h-5 w-5 text-secondary" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold">{treatment.title}</CardTitle>
              {treatment.message && (
                <p className="text-sm text-muted-foreground mt-1">{treatment.message}</p>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {treatment.points.map((point, index) => (
              <li 
                key={index} 
                className="flex items-start gap-3 p-2 rounded-lg hover:bg-secondary/5 transition-all duration-200 hover:translate-x-1 animate-fade-in" 
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Alert className="border-2 shadow-soft hover:shadow-medium transition-all duration-300 animate-fade-in">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Medical Disclaimer</AlertTitle>
        <AlertDescription>
          This analysis is for informational purposes only and should not replace professional medical advice. 
          Please consult with a healthcare provider for proper diagnosis and treatment.
        </AlertDescription>
      </Alert>
    </div>
  );
};
