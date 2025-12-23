import { useState } from "react";
import { FeatureInput, type RoadFeatures } from "@/components/feature-input";
import { PredictionChart } from "@/components/prediction-chart";
import { FeatureImportanceChart } from "@/components/feature-importance-chart";
import { Card } from "@/components/ui/card";
import { Activity, Map, BarChart3, Settings } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/hooks/use-toast";
import bgImage from "@assets/generated_images/abstract_digital_twin_road_network_background.png";

export default function Dashboard() {
  const { toast } = useToast();
  const [isCalculating, setIsCalculating] = useState(false);
  const [predictions, setPredictions] = useState<{ year: number; mri: number; threshold: number }[]>([]);

  const handleCalculate = async (data: RoadFeatures) => {
    setIsCalculating(true);
    
    // Simulate model processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simple mock logic to generate "believable" predictions based on the inputs
    // Insights from notebook: IRI_NEXT, Hydraulic Conductivity, Potholes are key.
    
    const baseMRI = data.iri_next;
    const currentYear = new Date().getFullYear();
    const newPredictions = [];

    // Model coefficients simulation (simplified from the notebook)
    const decayFactor = 
      (data.potholes_no * 0.02) + 
      (data.pavement_age * 0.01) + 
      (data.traffic_volume / 1000000) +
      (data.hydraulic_conductivity * 0.05);

    for (let i = 0; i <= 5; i++) {
      // Linear degradation model
      const mri = baseMRI + (decayFactor * i);
      newPredictions.push({
        year: currentYear + i,
        mri: Math.max(0, mri), // MRI can't be negative
        threshold: 2.5
      });
    }

    setPredictions(newPredictions);
    setIsCalculating(false);
    
    toast({
      title: "Model Prediction Complete",
      description: "Forecast generated based on Linear Regression parameters.",
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/95 to-background z-0 pointer-events-none" />

      <header className="relative z-10 border-b border-border bg-sidebar/50 backdrop-blur-md">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-md border border-primary/20">
              <Activity className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-display tracking-tight text-foreground">RoadWise Analytics</h1>
              <p className="text-xs text-muted-foreground font-mono">Pavement Deterioration Forecasting System</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              SYSTEM ONLINE
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 container mx-auto px-6 py-8">
        <Tabs defaultValue="analysis" className="space-y-8">
          <div className="flex items-center justify-between">
            <TabsList className="bg-card border border-border">
              <TabsTrigger value="analysis" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <BarChart3 className="h-4 w-4" />
                Predictive Analysis
              </TabsTrigger>
              <TabsTrigger value="map" className="gap-2" disabled>
                <Map className="h-4 w-4" />
                Geospatial View
              </TabsTrigger>
              <TabsTrigger value="settings" className="gap-2" disabled>
                <Settings className="h-4 w-4" />
                Model Config
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="analysis" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Inputs */}
              <div className="lg:col-span-4 space-y-6">
                <div className="prose prose-invert max-w-none mb-4">
                  <h3 className="text-lg font-display font-medium text-foreground">Model Parameters</h3>
                  <p className="text-sm text-muted-foreground">
                    Adjust the physical and environmental characteristics of the road segment to forecast Mean Roughness Index (MRI) deterioration.
                  </p>
                </div>
                <FeatureInput onCalculate={handleCalculate} isCalculating={isCalculating} />
              </div>

              {/* Right Column: Visualization */}
              <div className="lg:col-span-8 space-y-6">
                {predictions.length > 0 ? (
                  <PredictionChart data={predictions} />
                ) : (
                  <div className="h-full min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-sidebar-border rounded-lg bg-sidebar/20">
                    <BarChart3 className="h-16 w-16 text-muted-foreground mb-4 opacity-50" />
                    <h3 className="text-lg font-display text-muted-foreground">No Analysis Generated</h3>
                    <p className="text-sm text-muted-foreground/60 max-w-md text-center mt-2">
                      Enter road parameters in the panel to the left and run the prediction model to visualize future deterioration.
                    </p>
                  </div>
                )}

                {predictions.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FeatureImportanceChart />

                    <Card className="bg-card/30 border-sidebar-border p-4 h-full">
                      <div className="flex flex-col h-full justify-between">
                        <div>
                          <h4 className="text-sm font-mono text-secondary uppercase mb-2">Model Confidence</h4>
                          <div className="flex items-end gap-2 mb-1">
                            <span className="text-2xl font-bold text-foreground">92.2%</span>
                            <span className="text-xs text-muted-foreground mb-1">R² Score</span>
                          </div>
                          <div className="w-full bg-muted h-1 rounded-full overflow-hidden">
                            <div className="bg-secondary h-full w-[92%]"></div>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-4">
                          Based on validation against held-out test data (RMSE: 0.134)
                        </p>
                      </div>
                    </Card>
                  </div>
                )}
              </div>

            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
