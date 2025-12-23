import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

const formSchema = z.object({
  iri_next: z.coerce.number().min(0).max(5),
  potholes_no: z.coerce.number().min(0).max(100),
  hydraulic_conductivity: z.coerce.number().min(0).max(10),
  grade: z.coerce.number().min(0).max(10),
  pavement_age: z.coerce.number().min(0).max(50),
  traffic_volume: z.coerce.number().min(0).max(100000),
});

export type RoadFeatures = z.infer<typeof formSchema>;

interface FeatureInputProps {
  onCalculate: (data: RoadFeatures) => void;
  isCalculating: boolean;
}

export function FeatureInput({ onCalculate, isCalculating }: FeatureInputProps) {
  const form = useForm<RoadFeatures>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      iri_next: 1.5,
      potholes_no: 5,
      hydraulic_conductivity: 2.1,
      grade: 3,
      pavement_age: 12,
      traffic_volume: 15000,
    },
  });

  return (
    <Card className="border-sidebar-border bg-sidebar/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary font-mono uppercase text-sm tracking-wider">
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          Input Parameters
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onCalculate)} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="iri_next"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-mono text-muted-foreground uppercase">Current IRI (m/km)</FormLabel>
                    <FormControl>
                      <div className="space-y-3">
                        <Slider 
                          min={0} 
                          max={5} 
                          step={0.1} 
                          value={[field.value]} 
                          onValueChange={(vals) => field.onChange(vals[0])}
                          className="py-2"
                        />
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-muted-foreground">Smooth</span>
                          <Input {...field} className="w-20 h-8 text-right font-mono" />
                          <span className="text-xs text-muted-foreground">Rough</span>
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="potholes_no"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-mono text-muted-foreground uppercase">Potholes (Count)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} className="font-mono" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="pavement_age"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-mono text-muted-foreground uppercase">Pavement Age (Years)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} className="font-mono" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="hydraulic_conductivity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-mono text-muted-foreground uppercase">Hydraulic Conductivity</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" {...field} className="font-mono" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="grade"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-mono text-muted-foreground uppercase">Grade (%)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" {...field} className="font-mono" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="traffic_volume"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-mono text-muted-foreground uppercase">Daily Traffic Volume</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} className="font-mono" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-mono uppercase tracking-wider h-12"
              disabled={isCalculating}
            >
              {isCalculating ? "Running Model..." : "Run Prediction Model"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
