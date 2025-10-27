"use client"
import { useState } from "react";
import axios from "axios";
import * as XLSX from 'xlsx';
import { Button } from "./(components)/(models)/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./(components)/(models)/dialog";

import {
  AlertTriangle,
  CheckCircle,
  Download,
  FileText,
  Upload,
} from "lucide-react";
import { Label } from "./(components)/(models)/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./(components)/(models)/table";
import { Badge } from "./(components)/(models)/badge";


interface BulkImportDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  description?: string;
  downloadTemplate?: () => void;
  headers?: string[];
  previewColumns?: { key: string; label: string, required: boolean }[];
  parseRowsToPayload?: (rows: string[][]) => any[];
  uploadUrl?: string;
  onSuccess?: () => void;
  headerRowNumber: number;
}

const BulkImportDialog: React.FC<BulkImportDialogProps> = ({
  open,
  onOpenChange,
  title,
  description,
  downloadTemplate,
  headers,
  previewColumns,
  parseRowsToPayload,
  uploadUrl,
  onSuccess,
  headerRowNumber
}) => {
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [importPreviewData, setImportPreviewData] = useState<any[]>([]);
  const [importStep, setImportStep] = useState<"upload" | "preview" | "processing" | "complete">("upload");
  const [isProcessingImport, setIsProcessingImport] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setImportErrors([]);
    setImportPreviewData([]);
    setImportFile(file || null);

    if (!file) return;

    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json<string[]>(sheet, { header: 1 });
      
      const headerRow = headerRowNumber !== undefined ? jsonData[headerRowNumber] : undefined;
      console.log("headerRow", headerRow)
      if (!headerRow || !headers?.every((h, i) => h === headerRow[i])) {
        setImportErrors(["Invalid header. Please use the correct template."]);
        return;
      }

      const rows = jsonData
        .slice((headerRowNumber ?? 0) + 1)
        .filter((row) => row.some((val) => val));

      const parsed = parseRowsToPayload(rows);

      const enriched = parsed.map((entry, i) => {
        const errors = previewColumns
          .map((col) =>
            col.required && !entry[col.key]
              ? `${col.label} is required`
              : null
          )
          .filter(Boolean);
        return { ...entry, errors };
      });

      setImportPreviewData(enriched);
      setImportStep("preview");
    } catch (err) {
      setImportErrors(["Failed to parse file. Please ensure it's a valid .xlsx file."]);
    }
  };

  const processImport = async () => {
    setImportStep("processing");
    setIsProcessingImport(true);

    try {
      const payload = importPreviewData.map(({ errors, ...rest }) => rest);
      const bulkImportUrl = `${process.env.NEXT_PUBLIC_API_URL}${uploadUrl}`
      
      
      const response = await axios.post(bulkImportUrl, payload, {
        headers: {
          "Content-Type": "application/json",
          "X-API-KEY": "Asset@2024",
        },
        withCredentials: true,
      });

      setImportStep("complete");
      onSuccess?.();
    } catch (error) {
      setImportErrors(["Import failed. Please try again later."]);
      setImportStep("preview");
    } finally {
      setIsProcessingImport(false);
    }
  };

  const handleImportComplete = () => {
    setImportFile(null);
    setImportErrors([]);
    setImportPreviewData([]);
    setImportStep("upload");
    onOpenChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o && !isProcessingImport) onOpenChange(false);
      }}
    >
      <DialogContent className="!w-[65rem] !max-w-[90vw] !max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5 text-blue-600" />
            {title}
          </DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-hidden">
          {importStep === "upload" && (
            <div className="space-y-6 py-4">
              {/* Instructions */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-blue-900 mb-2">How to import:</h3>
                    <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                      <li>Download the CSV template below</li>
                      <li>Fill in your data following the template format</li>
                      <li>Save the file and upload it using the file selector</li>
                      <li>Review the preview and confirm the import</li>
                    </ol>
                  </div>
                </div>
              </div>

              {/* Template Download */}
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <Download className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Download CSV Template</h4>
                      <p className="text-sm text-gray-600">Get the required format for importing</p>
                    </div>
                  </div>
                  <Button onClick={downloadTemplate} variant="outline" className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Download Template
                  </Button>
                </div>
              </div>

              {/* File Upload */}
              <div className="space-y-4">
                <Label className="text-sm font-medium">Upload CSV File</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                  <div className="space-y-4">
                    <div className="mx-auto w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Upload className="h-6 w-6 text-gray-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Choose a CSV file to upload</p>
                      <p className="text-sm text-gray-500">Maximum file size: 10MB</p>
                    </div>
                    <div>
                      <input
                        type="file"
                        accept=".xlsx"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="csv-upload"
                      />
                      <label
                        htmlFor="csv-upload"
                        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer"
                      >
                        Select Excel File
                      </label>
                    </div>
                  </div>
                </div>
                {importFile && (
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <CheckCircle className="h-4 w-4" />
                    Selected: {importFile.name}
                  </div>
                )}
              </div>

              {/* Errors */}
              {importErrors.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-red-900 mb-2">
                        Validation Errors ({importErrors.length})
                      </h4>
                      <div className="max-h-32 overflow-y-auto">
                        <ul className="text-sm text-red-800 space-y-1">
                          {importErrors.map((error, index) => (
                            <li key={index}>• {error}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {importStep === "preview" && (
            <div className="space-y-4 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Preview Import Data</h3>
                  <p className="text-sm text-gray-600">Review {importPreviewData.length} records before importing</p>
                </div>
                <Button onClick={() => setImportStep("upload")} variant="outline" size="sm">
                  Back to Upload
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <div className="max-h-96 overflow-y-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        {previewColumns !== undefined && previewColumns.map((col) => (
                          <TableHead key={col.key}>{col.label}</TableHead>
                        ))}
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {importPreviewData.map((row, index) => (
                        <TableRow key={index} className={row.errors?.length > 0 ? "bg-red-50" : ""}>
                          {previewColumns !== undefined  && previewColumns.map((col) => (
                            <TableCell key={col.key}>
                              <div className="font-medium">{row[col.key]}</div>
                              {row.errors?.length > 0 && row.errors.find((err:any) =>
                                err.toLowerCase().includes(col.label.toLowerCase())
                              ) && (
                                  <div className="text-xs text-red-600">
                                    {row.errors.find((err:any) =>
                                      err.toLowerCase().includes(col.label.toLowerCase())
                                    )}
                                  </div>
                                )}
                            </TableCell>
                          ))}
                          <TableCell>
                            {row.errors?.length > 0 ? (
                              <Badge variant="destructive">Error</Badge>
                            ) : (
                              <Badge className="bg-green-100 text-green-800">Ready</Badge>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          )}

          {importStep === "processing" && (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
              </div>
              <div className="text-center">
                <h3 className="font-medium text-gray-900 mb-2">Processing Import...</h3>
                <p className="text-sm text-gray-600">Please wait while we import your data. This may take a few moments.</p>
              </div>
            </div>
          )}

          {importStep === "complete" && (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-center">
                <h3 className="font-medium text-gray-900 mb-2">Import Completed!</h3>
                <p className="text-sm text-gray-600">Successfully imported {importPreviewData.length} records.</p>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          {importStep === "upload" && (
            <div className="flex justify-end space-x-2 w-full">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
            </div>
          )}

          {importStep === "preview" && (
            <div className="flex justify-end space-x-2 w-full">
              <Button variant="outline" onClick={() => setImportStep("upload")}>Back</Button>
              <Button onClick={processImport} disabled={importErrors.length > 0} className="bg-blue-600 hover:bg-blue-700">
                <Upload className="h-4 w-4 mr-2" />
                Import {importPreviewData.length}
              </Button>
            </div>
          )}

          {importStep === "processing" && (
            <div className="flex justify-center w-full">
              <Button disabled className="bg-blue-600">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Processing...
              </Button>
            </div>
          )}

          {importStep === "complete" && (
            <div className="flex justify-end space-x-2 w-full">
              <Button onClick={handleImportComplete} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Done
              </Button>
            </div>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default BulkImportDialog;
