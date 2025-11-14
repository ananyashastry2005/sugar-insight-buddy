import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Printer, ArrowLeft } from "lucide-react";

interface PrintReportState {
  fbs: number;
  ppbs: number;
  hba1c: number;
}

const PrintReport = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as PrintReportState | null;

  useEffect(() => {
    if (!state) {
      navigate("/");
    }
  }, [state, navigate]);

  if (!state) {
    return null;
  }

  const { fbs, ppbs, hba1c } = state;

  const analyzeDiabetes = (fbs: number, ppbs: number, hba1c: number) => {
    if (fbs >= 126 || ppbs >= 200 || hba1c >= 6.5) return "diabetes";
    if ((fbs >= 100 && fbs < 126) || (ppbs >= 140 && ppbs < 200) || (hba1c >= 5.7 && hba1c < 6.5)) {
      return "prediabetes";
    }
    return "normal";
  };

  const status = analyzeDiabetes(fbs, ppbs, hba1c);

  const getStatusDetails = () => {
    switch (status) {
      case "diabetes":
        return {
          title: "Diabetes Detected",
          description: "Your blood sugar levels indicate diabetes.",
          recommendation: "Please consult with a healthcare provider immediately for proper diagnosis and treatment plan."
        };
      case "prediabetes":
        return {
          title: "Prediabetes Detected",
          description: "Your blood sugar levels are higher than normal but not yet in the diabetes range.",
          recommendation: "Lifestyle modifications including diet and exercise can help prevent or delay type 2 diabetes. Consult your healthcare provider for personalized advice."
        };
      default:
        return {
          title: "Normal Range",
          description: "Your blood sugar levels are within the normal range.",
          recommendation: "Continue maintaining a healthy lifestyle with regular exercise and balanced diet. Regular monitoring is recommended."
        };
    }
  };

  const statusDetails = getStatusDetails();
  const currentDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background p-8">
      {/* Print buttons - hidden when printing */}
      <div className="no-print mb-8 flex gap-4">
        <Button
          variant="outline"
          onClick={() => navigate("/")}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <Button onClick={handlePrint}>
          <Printer className="h-4 w-4 mr-2" />
          Print / Save as PDF
        </Button>
      </div>

      {/* Print-friendly content */}
      <div className="print-content max-w-4xl mx-auto bg-white text-black p-12">
        <header className="border-b-2 border-gray-800 pb-6 mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Diabetes Screening Report</h1>
          <p className="text-gray-600">Generated on {currentDate}</p>
        </header>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Test Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border-2 border-gray-300 rounded-lg p-6">
              <h3 className="text-sm font-medium text-gray-600 mb-2">Fasting Blood Sugar (FBS)</h3>
              <p className="text-3xl font-bold text-gray-900 mb-1">{fbs} <span className="text-xl">mg/dL</span></p>
              <p className="text-sm text-gray-600">Normal: 70-99 mg/dL</p>
            </div>

            <div className="border-2 border-gray-300 rounded-lg p-6">
              <h3 className="text-sm font-medium text-gray-600 mb-2">Post-Prandial Blood Sugar (PPBS)</h3>
              <p className="text-3xl font-bold text-gray-900 mb-1">{ppbs} <span className="text-xl">mg/dL</span></p>
              <p className="text-sm text-gray-600">Normal: &lt;140 mg/dL</p>
            </div>

            <div className="border-2 border-gray-300 rounded-lg p-6">
              <h3 className="text-sm font-medium text-gray-600 mb-2">HbA1c (3-month avg)</h3>
              <p className="text-3xl font-bold text-gray-900 mb-1">{hba1c} <span className="text-xl">%</span></p>
              <p className="text-sm text-gray-600">Normal: &lt;5.7%</p>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Diagnosis</h2>
          <div className="border-l-4 border-gray-800 bg-gray-50 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{statusDetails.title}</h3>
            <p className="text-gray-700 mb-4">{statusDetails.description}</p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Recommendations</h2>
          <div className="bg-gray-50 rounded-lg p-6">
            <p className="text-gray-700 leading-relaxed">{statusDetails.recommendation}</p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Understanding Your Results</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Blood Sugar Level Ranges:</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>Normal FBS:</strong> 70-99 mg/dL</li>
                <li><strong>Normal PPBS:</strong> Less than 140 mg/dL</li>
                <li><strong>Normal HbA1c:</strong> Less than 5.7%</li>
                <li><strong>Prediabetes FBS:</strong> 100-125 mg/dL</li>
                <li><strong>Prediabetes PPBS:</strong> 140-199 mg/dL</li>
                <li><strong>Prediabetes HbA1c:</strong> 5.7-6.4%</li>
                <li><strong>Diabetes FBS:</strong> 126 mg/dL or higher</li>
                <li><strong>Diabetes PPBS:</strong> 200 mg/dL or higher</li>
                <li><strong>Diabetes HbA1c:</strong> 6.5% or higher</li>
              </ul>
            </div>
          </div>
        </section>

        <footer className="border-t-2 border-gray-300 pt-6 mt-12">
          <p className="text-sm text-gray-600">
            <strong>Disclaimer:</strong> This screening tool is for informational purposes only and should not replace professional medical advice. 
            Always consult with a qualified healthcare provider for proper diagnosis and treatment.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default PrintReport;
