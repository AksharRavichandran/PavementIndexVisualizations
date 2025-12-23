import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, TrendingUp } from "lucide-react";

interface PredictionData {
  year: number;
  mri: number;
  threshold: number;
}

interface PredictionChartProps {
  data: PredictionData[];
}

export function PredictionChart({ data }: PredictionChartProps) {
  const currentMRI = data[0].mri;
  const futureMRI = data[data.length - 1].mri;
  const deterioration = ((futureMRI - currentMRI) / currentMRI) * 100;
  
  // Maintenance year is when MRI crosses 2.5 (arbitrary threshold for this mockup)
  const maintenanceYear = data.find(d => d.mri > 2.5)?.year;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card/50 border-sidebar-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-mono text-muted-foreground uppercase">Current MRI</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-display font-bold text-foreground">{currentMRI.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">International Roughness Index</p>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 border-sidebar-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-mono text-muted-foreground uppercase">5-Year Deterioration</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-display font-bold text-destructive">+{deterioration.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground mt-1">Projected increase in roughness</p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-sidebar-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-mono text-muted-foreground uppercase">Maintenance Status</CardTitle>
          </CardHeader>
          <CardContent>
            {maintenanceYear ? (
              <div className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="h-8 w-8" />
                <div>
                  <div className="text-lg font-bold font-display">Required in {maintenanceYear}</div>
                  <p className="text-xs text-muted-foreground">Critical threshold approach</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-green-500">
                <CheckCircle className="h-8 w-8" />
                <div>
                  <div className="text-lg font-bold font-display">No Action Needed</div>
                  <p className="text-xs text-muted-foreground">Within acceptable limits</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="border-sidebar-border bg-sidebar/50 backdrop-blur-sm h-[400px]">
        <CardHeader>
          <CardTitle className="text-secondary font-mono uppercase text-sm tracking-wider">MRI Forecast Model (Linear Regression)</CardTitle>
          <CardDescription>Projected pavement deterioration over the next 5 years</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMri" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis 
                dataKey="year" 
                stroke="hsl(var(--muted-foreground))" 
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))" 
                fontSize={12}
                tickLine={false}
                axisLine={false}
                domain={[0, 'auto']}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--popover))', 
                  borderColor: 'hsl(var(--border))',
                  borderRadius: 'var(--radius)',
                  color: 'hsl(var(--popover-foreground))'
                }}
                itemStyle={{ color: 'hsl(var(--primary))' }}
                labelStyle={{ color: 'hsl(var(--muted-foreground))' }}
              />
              <ReferenceLine y={2.5} label="Critical Threshold" stroke="hsl(var(--destructive))" strokeDasharray="3 3" />
              <Area 
                type="monotone" 
                dataKey="mri" 
                stroke="hsl(var(--primary))" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorMri)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
