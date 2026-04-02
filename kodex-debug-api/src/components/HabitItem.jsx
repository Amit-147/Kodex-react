import { useState } from "react";
import { useHabit } from "../context/HabitContext";

const HabitItem = ({ habit }) => {
  const { toggleHabit, deleteHabit, updateHabit, getStreak } = useHabit();

  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState(habit);

  const today = new Date().toISOString().split("T")[0];
  const isDoneToday = habit.completedDates?.includes(today) || false;

  const handleSave = () => {
    updateHabit(habit.id, editData);
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="p-4 bg-white rounded-lg border border-indigo-200 shadow-sm transition-all">
        <div className="space-y-3">
          <input
            className="w-full px-3 py-2 rounded-md border border-slate-300 focus:border-indigo-500 outline-none text-sm font-semibold text-slate-800"
            value={editData.name}
            onChange={(e) => setEditData({ ...editData, name: e.target.value })}
            placeholder="Habit Name"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              className="px-3 py-2 rounded-md border border-slate-300 focus:border-indigo-500 outline-none text-sm text-slate-800"
              value={editData.goalValue}
              onChange={(e) => setEditData({ ...editData, goalValue: e.target.value })}
              placeholder="Goal"
            />
            <select
              className="px-3 py-2 rounded-md border border-slate-300 focus:border-indigo-500 outline-none text-sm text-slate-700"
              value={editData.priority}
              onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <div className="flex gap-2 pt-2">
            <button
              className="flex-1 bg-indigo-600 text-white py-2 rounded-md text-sm font-bold active:scale-95 transition-transform"
              onClick={handleSave}
            >
              Save Changes
            </button>
            <button
              className="px-4 py-2 bg-slate-100 text-slate-500 rounded-md text-sm font-semibold active:scale-95 transition-transform"
              onClick={() => {
                setEditData(habit);
                setEditing(false);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-4 bg-white rounded-lg border border-slate-200 transition-all ${isDoneToday ? "opacity-75 shadow-none" : "shadow-sm hover:shadow-md"}`}>
      <div className="space-y-4">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex gap-2 items-center mb-1">
              <span className="text-[10px] font-bold uppercase text-indigo-600 tracking-tighter">{habit.category || "General"}</span>
              <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${habit.priority === "High" ? "text-red-600 bg-red-100" : habit.priority === "Medium" ? "text-orange-600 bg-orange-100" : "text-slate-600 bg-slate-100"}`}>
                {habit.priority}
              </span>
            </div>
            <h3 className={`text-lg font-bold ${isDoneToday ? "text-slate-400 line-through" : "text-slate-800"}`}>
              {habit.name}
            </h3>
          </div>
          <div className="text-right ml-4">
            <div className="flex items-center justify-end text-slate-700">
              <span className="text-sm font-bold">{getStreak(habit.completedDates)}</span>
              <span className="ml-1 text-orange-500 font-black text-xs">^^</span>
            </div>
            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-tight">Streak</p>
          </div>
        </div>

        {habit.motivation && (
          <p className="text-sm text-slate-500 border-l-2 border-slate-100 pl-3 py-0.5 italic">
            {habit.motivation}
          </p>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="text-xs">
            <span className="text-slate-400 block font-medium uppercase tracking-tighter">Goal</span>
            <span className="font-semibold text-slate-700">{habit.goalValue} {habit.unit}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              <button
                className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors"
                title="Edit"
                onClick={() => setEditing(true)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
                title="Delete"
                onClick={() => deleteHabit(habit.id)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
            <button
              className={`px-4 py-2 rounded text-sm font-semibold transition-all active:scale-95 ${isDoneToday ? "bg-slate-100 text-slate-500" : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm"
                }`}
              onClick={() => toggleHabit(habit.id)}
            >
              {isDoneToday ? "Completed" : "Complete"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HabitItem;
