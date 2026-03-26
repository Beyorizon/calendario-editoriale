import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { ContentEntry, PostType, FormatType } from "./content-dialog";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isSameMonth, addMonths, subMonths, startOfWeek, endOfWeek, getMonth, getDate } from "date-fns";
import { it } from "date-fns/locale";
import { cn } from "./ui/utils";
import { useDrag, useDrop } from "react-dnd";

interface CalendarViewProps {
  currentDate: Date;
  entries: ContentEntry[];
  onDateChange: (date: Date) => void;
  onEntryClick: (entry: ContentEntry) => void;
  onEntryMove: (entryId: string, newDate: Date) => void;
}

const postTypeColors: Record<PostType, string> = {
  instagram: "bg-pink-500",
  facebook: "bg-blue-600",
  tiktok: "bg-black",
  linkedin: "bg-blue-700",
  twitter: "bg-sky-500",
};

const formatIcons: Record<FormatType, string> = {
  reel: "🎬",
  carosello: "📸",
  statico: "📷",
  storia: "⭕",
  video: "🎥",
};

const ITEM_TYPE = "CALENDAR_ENTRY";

// Festività Italiane
function getItalianHolidays(year: number): Date[] {
  const holidays: Date[] = [
    new Date(year, 0, 1),   // Capodanno
    new Date(year, 0, 6),   // Epifania
    new Date(year, 3, 25),  // Festa della Liberazione
    new Date(year, 4, 1),   // Festa del Lavoro
    new Date(year, 5, 2),   // Festa della Repubblica
    new Date(year, 7, 15),  // Ferragosto
    new Date(year, 10, 1),  // Ognissanti
    new Date(year, 11, 8),  // Immacolata Concezione
    new Date(year, 11, 25), // Natale
    new Date(year, 11, 26), // Santo Stefano
  ];
  
  // Calcolo Pasqua (algoritmo di Meeus/Jones/Butcher)
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  
  const easter = new Date(year, month, day);
  const easterMonday = new Date(year, month, day + 1);
  
  holidays.push(easter, easterMonday);
  
  return holidays;
}

function isHoliday(date: Date): boolean {
  const year = date.getFullYear();
  const holidays = getItalianHolidays(year);
  return holidays.some(holiday => isSameDay(holiday, date));
}

interface DraggableEntryProps {
  entry: ContentEntry;
  onClick: (entry: ContentEntry) => void;
}

function DraggableEntry({ entry, onClick }: DraggableEntryProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ITEM_TYPE,
    item: { id: entry.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <button
      ref={drag}
      onClick={() => onClick(entry)}
      className={cn(
        "w-full text-left text-xs rounded hover:ring-2 ring-white transition-all cursor-move overflow-hidden",
        entry.status === "draft" && "opacity-50",
        entry.status === "scheduled" && "opacity-75",
        isDragging && "opacity-30"
      )}
    >
      {entry.coverImage ? (
        <div className="relative w-full h-20 sm:h-16 rounded overflow-hidden group">
          <img 
            src={entry.coverImage} 
            alt={entry.client}
            className="w-full h-full object-cover"
          />
          <div className={cn(
            "absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-end p-1.5",
            postTypeColors[entry.postType]
          )}>
            <div className="flex items-center gap-1 w-full text-white">
              <span className="text-sm">{formatIcons[entry.format]}</span>
              <span className="truncate font-medium text-xs sm:text-xs">{entry.client}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className={cn(
          "p-1.5 text-white flex items-center gap-1",
          postTypeColors[entry.postType]
        )}>
          <span>{formatIcons[entry.format]}</span>
          <span className="truncate">{entry.client}</span>
        </div>
      )}
    </button>
  );
}

interface DroppableDayProps {
  day: Date;
  dayEntries: ContentEntry[];
  isCurrentMonth: boolean;
  isToday: boolean;
  isHoliday: boolean;
  onEntryClick: (entry: ContentEntry) => void;
  onDrop: (entryId: string, newDate: Date) => void;
}

function DroppableDay({ day, dayEntries, isCurrentMonth, isToday, isHoliday: isHolidayDay, onEntryClick, onDrop }: DroppableDayProps) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ITEM_TYPE,
    drop: (item: { id: string }) => {
      onDrop(item.id, day);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      className={cn(
        "bg-card p-2 min-h-[120px] transition-colors",
        !isCurrentMonth && "opacity-40",
        isToday && "ring-2 ring-primary",
        isOver && "bg-primary/10 ring-2 ring-primary",
        isHolidayDay && "bg-red-50 dark:bg-red-950/20"
      )}
    >
      <div className={cn(
        "text-sm mb-2 font-medium",
        isHolidayDay && "text-red-600 dark:text-red-400"
      )}>
        {format(day, "d")}
        {isHolidayDay && " 🎉"}
      </div>
      <div className="space-y-1">
        {dayEntries.slice(0, 3).map((entry) => (
          <DraggableEntry key={entry.id} entry={entry} onClick={onEntryClick} />
        ))}
        {dayEntries.length > 3 && (
          <div className="text-xs text-muted-foreground pl-1">
            +{dayEntries.length - 3} altro
          </div>
        )}
      </div>
    </div>
  );
}

export function CalendarView({ currentDate, entries, onDateChange, onEntryClick, onEntryMove }: CalendarViewProps) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  
  // Inizia dal lunedì (weekStartsOn: 1)
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start: startDate, end: endDate });

  const getEntriesForDay = (day: Date) => {
    return entries.filter((entry) => isSameDay(entry.date, day));
  };

  const handlePrevMonth = () => {
    onDateChange(subMonths(currentDate, 1));
  };

  const handleNextMonth = () => {
    onDateChange(addMonths(currentDate, 1));
  };

  const handleToday = () => {
    onDateChange(new Date());
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">{format(currentDate, "MMMM yyyy", { locale: it })}</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleToday}>
            Oggi
          </Button>
          <Button variant="outline" size="icon" onClick={handlePrevMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={handleNextMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-px bg-border rounded-lg overflow-hidden flex-1">
        {["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"].map((day) => (
          <div key={day} className="bg-muted p-3 text-center text-sm font-medium">
            {day}
          </div>
        ))}

        {days.map((day, index) => {
          const dayEntries = getEntriesForDay(day);
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isToday = isSameDay(day, new Date());
          const isHolidayDay = isHoliday(day);

          return (
            <DroppableDay
              key={index}
              day={day}
              dayEntries={dayEntries}
              isCurrentMonth={isCurrentMonth}
              isToday={isToday}
              isHoliday={isHolidayDay}
              onEntryClick={onEntryClick}
              onDrop={onEntryMove}
            />
          );
        })}
      </div>
    </div>
  );
}