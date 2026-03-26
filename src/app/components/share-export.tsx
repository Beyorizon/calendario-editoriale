import { Share2, Printer, Download, Check } from "lucide-react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { ContentEntry } from "./content-dialog";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { useState } from "react";

interface ShareExportProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  entries: ContentEntry[];
  title: string;
  description: string;
}

export function ShareExport({ open, onOpenChange, entries, title, description }: ShareExportProps) {
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const sortedEntries = [...entries].sort((a, b) => a.date.getTime() - b.date.getTime());
    
    const csvHeader = "Data,Ora,Cliente,Settimana,Nome Post,Piattaforma,Formato,Piatto/Concept,Obiettivo,Caption,Stato\n";
    const csvRows = sortedEntries.map((entry) => {
      const date = format(entry.date, "dd/MM/yyyy", { locale: it });
      const time = format(entry.date, "HH:mm");
      const caption = `"${entry.caption?.replace(/"/g, '""') || ''}"`;
      
      return [
        date,
        time,
        entry.client,
        entry.week || "",
        entry.postName || "",
        entry.postType,
        entry.format,
        entry.dish || "",
        entry.objective,
        caption,
        entry.status,
      ].join(",");
    }).join("\n");

    const csv = csvHeader + csvRows;
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    
    link.setAttribute("href", url);
    link.setAttribute("download", `piano-editoriale-${format(new Date(), "yyyy-MM-dd")}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyJSON = () => {
    const data = {
      title,
      description,
      entries: entries.map(entry => ({
        ...entry,
        date: entry.date.toISOString(),
      })),
    };
    
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Condividi ed Esporta</DialogTitle>
          <DialogDescription>
            Scegli come vuoi condividere il tuo piano editoriale con i clienti
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-3">
            <h4 className="text-sm font-medium">Opzioni di Condivisione</h4>
            
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={handlePrint}
            >
              <Printer className="mr-2 h-4 w-4" />
              Stampa o Salva come PDF
            </Button>
            
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={handleExportCSV}
            >
              <Download className="mr-2 h-4 w-4" />
              Esporta come CSV (Excel)
            </Button>
            
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={handleCopyJSON}
            >
              {copied ? (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Copiato!
                </>
              ) : (
                <>
                  <Share2 className="mr-2 h-4 w-4" />
                  Copia Dati (JSON)
                </>
              )}
            </Button>
          </div>

          <div className="pt-4 border-t">
            <p className="text-xs text-muted-foreground">
              <strong>Suggerimento:</strong> Usa "Stampa" e seleziona "Salva come PDF" per creare un documento professionale da inviare via email al cliente.
            </p>
          </div>

          <div className="pt-2">
            <p className="text-xs text-muted-foreground">
              <strong>CSV/Excel:</strong> Perfetto per condividere i dati in formato tabella che il cliente può aprire con Excel o Google Sheets.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
