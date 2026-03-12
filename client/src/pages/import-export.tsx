import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Download, FileSpreadsheet, ArrowRightLeft } from "lucide-react";

export default function ImportExport() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Data Exchange</h1>
        <p className="text-muted-foreground mt-2">Import from spreadsheets or export to Workforce.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5 text-primary" />
              Export to Workforce
            </CardTitle>
            <CardDescription>
              Generate standard HKops spreadsheet payload for backend ingestion.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-md bg-background/50 p-4 border border-border">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Sheets included:</span>
                <span className="text-muted-foreground">8 sheets</span>
              </div>
              <ul className="mt-2 text-xs text-muted-foreground space-y-1 list-disc list-inside pl-4">
                <li>Properties & Rooms</li>
                <li>Live_Room_Status</li>
                <li>Housekeeping_Tasks</li>
                <li>Staff_Shifts</li>
                <li>And more...</li>
              </ul>
            </div>
            <Button className="w-full gap-2">
              <FileSpreadsheet className="h-4 w-4" />
              Download Payload .xlsx
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Import from Spreadsheet
            </CardTitle>
            <CardDescription>
              Update system state from an external spreadsheet template.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-md border border-dashed border-border p-8 flex flex-col items-center justify-center text-center">
              <FileSpreadsheet className="h-8 w-8 text-muted-foreground mb-3" />
              <p className="text-sm font-medium">Drag & drop your HKops template here</p>
              <p className="text-xs text-muted-foreground mt-1 mb-4">.xlsx or .csv up to 10MB</p>
              <Button variant="outline" size="sm">Select File</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <ArrowRightLeft className="h-5 w-5" />
            Data Map Validation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-muted-foreground space-y-4">
            <p>The import engine validates against the following constraints before applying to state:</p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded border border-border p-3">
                <span className="font-semibold block text-foreground">Room Status</span>
                Must be enum: Clean, Dirty, Cleaning, Out of Order, Inspected
              </div>
              <div className="rounded border border-border p-3">
                <span className="font-semibold block text-foreground">Task Priority</span>
                Must be enum: Low, Normal, High, Urgent
              </div>
              <div className="rounded border border-border p-3">
                <span className="font-semibold block text-foreground">Relational Integrety</span>
                roomId must exist in Rooms sheet
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}