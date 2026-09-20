import { PageConfig } from "@/components/PageHeader/PageConfig";
import { Download, Plus } from "lucide-react";
import { UIScaleSlider } from "@/components/UIScaleSlider";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Dashboard() {
  return (
    <div className="flex flex-col h-full w-full">
      <PageConfig 
        title="Dashboard"
        subtitle="Welcome to your Acme Inc dashboard overview."
        rightAccessory={[
          {
            buttonName: "New Item",
            Icon: <Plus className="w-4 h-4 mr-2" />,
            OnClick: () => console.log("New Item Clicked"),
          },
          {
            buttonName: "Export",
            Icon: <Download className="w-4 h-4 mr-2" />,
            OnClick: () => console.log("Export Clicked"),
          }
        ]}
      />
      <div className="p-page flex-1 flex flex-col gap-page">
        <UIScaleSlider />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-page">
          {/* Mock cards to demonstrate scaling */}
          {[1, 2, 3].map(i => (
            <Card key={i}>
              <CardHeader>
                <CardTitle>Metric Card {i}</CardTitle>
                <CardDescription>
                  This card will scale up and down depending on the global CSS variable.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{Math.round(Math.random() * 1000)}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
