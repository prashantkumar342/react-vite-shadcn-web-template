import { useAppConfigStore } from "@/store/appConfig.store";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function UIScaleSlider() {
  const { appScale, setAppScale } = useAppConfigStore();

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>UI Scale Testing</CardTitle>
        <CardDescription>
          Adjust the slider below to test the global application scale. The layout will adapt proportionally.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium w-12 text-right">
            {Math.round(appScale * 100)}%
          </span>
          <Slider
            min={0.5}
            max={1.5}
            step={0.05}
            value={appScale}
            onValueChange={(val) => setAppScale(Array.isArray(val) ? val[0] : val)}
            className="flex-1"
          />
          <Button variant="outline" size="sm" onClick={() => setAppScale(1)}>
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
