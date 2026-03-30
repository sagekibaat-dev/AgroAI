import { useState, useEffect } from "react";
import { useFarmer } from "@/context/FarmerContext";
import { Plus, Trash2, BookOpen, X } from "lucide-react";
import BottomNav from "@/components/BottomNav";

const RecordsScreen = () => {
  const { records, addRecord, deleteRecord, fetchRecords } = useFarmer();
  const [showForm, setShowForm] = useState(false);
  const [cropName, setCropName] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [filter, setFilter] = useState("");

  useEffect(() => { fetchRecords(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cropName || !date) return;
    await addRecord({ crop: cropName, date, notes });
    setCropName("");
    setDate("");
    setNotes("");
    setShowForm(false);
  };

  const uniqueCrops = [...new Set(records.map((r) => r.crop))];
  const filtered = filter ? records.filter((r) => r.crop === filter) : records;

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-primary px-5 pt-12 pb-6 rounded-b-3xl flex items-center justify-between">
        <h1 className="text-xl font-extrabold text-primary-foreground">📒 Farm Records</h1>
        <button onClick={() => setShowForm(true)} className="bg-primary-foreground/20 text-primary-foreground p-2 rounded-xl">
          <Plus size={24} />
        </button>
      </div>

      <div className="px-5 mt-5 space-y-4">
        {uniqueCrops.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            <button onClick={() => setFilter("")} className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${!filter ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>All</button>
            {uniqueCrops.map((crop) => (
              <button key={crop} onClick={() => setFilter(crop)} className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${filter === crop ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{crop}</button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <BookOpen size={48} className="mx-auto mb-3 opacity-40" />
            <p className="font-semibold">No records yet</p>
            <p className="text-sm">Tap + to add your first record</p>
          </div>
        ) : (
          filtered.map((record, i) => (
            <div key={record.id} className="bg-card rounded-2xl p-5 shadow-card animate-fade-up flex items-start justify-between" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="flex-1">
                <h3 className="font-bold text-foreground text-lg">🌾 {record.crop}</h3>
                <p className="text-sm text-muted-foreground mt-1">📅 {record.date}</p>
                {record.notes && <p className="text-sm text-foreground mt-2 bg-muted rounded-lg p-3">{record.notes}</p>}
              </div>
              <button onClick={() => deleteRecord(record.id)} className="text-muted-foreground hover:text-destructive p-2 transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-foreground/40 flex items-end justify-center">
          <form onSubmit={handleSubmit} className="w-full max-w-lg bg-card rounded-t-3xl p-6 space-y-4 animate-fade-up">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Add Record</h2>
              <button type="button" onClick={() => setShowForm(false)} className="text-muted-foreground p-1"><X size={24} /></button>
            </div>
            <input placeholder="Crop Name (e.g. Rice, Wheat)" value={cropName} onChange={(e) => setCropName(e.target.value)} required className="w-full h-14 px-4 rounded-xl bg-muted text-foreground placeholder:text-muted-foreground text-lg font-semibold border-2 border-transparent focus:border-primary focus:outline-none" />
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="w-full h-14 px-4 rounded-xl bg-muted text-foreground text-lg font-semibold border-2 border-transparent focus:border-primary focus:outline-none" />
            <textarea placeholder="Notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="w-full px-4 py-3 rounded-xl bg-muted text-foreground placeholder:text-muted-foreground text-lg font-semibold border-2 border-transparent focus:border-primary focus:outline-none resize-none" />
            <button type="submit" className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-bold text-lg active:scale-[0.98] transition-transform">Save Record 📝</button>
          </form>
        </div>
      )}

      <BottomNav />
    </div>
  );
};

export default RecordsScreen;
