import { useState } from "react";
import { Dumbbell, Play, CheckCircle2, Clock, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

const days = [
  { day: "Monday — Push", completed: true, exercises: [
    { name: "Bench Press", sets: "4×8", weight: "185 lbs", rest: "90s", completed: true },
    { name: "Overhead Press", sets: "3×10", weight: "95 lbs", rest: "75s", completed: true },
    { name: "Incline DB Press", sets: "3×12", weight: "60 lbs", rest: "60s", completed: true },
    { name: "Lateral Raises", sets: "3×15", weight: "20 lbs", rest: "45s", completed: true },
    { name: "Tricep Pushdowns", sets: "3×12", weight: "50 lbs", rest: "60s", completed: true },
  ]},
  { day: "Tuesday — Pull", completed: true, exercises: [
    { name: "Deadlift", sets: "4×6", weight: "275 lbs", rest: "120s", completed: true },
    { name: "Barbell Rows", sets: "3×10", weight: "135 lbs", rest: "75s", completed: true },
    { name: "Lat Pulldowns", sets: "3×12", weight: "120 lbs", rest: "60s", completed: true },
    { name: "Face Pulls", sets: "3×15", weight: "30 lbs", rest: "45s", completed: true },
    { name: "Barbell Curls", sets: "3×10", weight: "65 lbs", rest: "60s", completed: true },
  ]},
  { day: "Wednesday — Legs", completed: false, exercises: [
    { name: "Barbell Squats", sets: "4×8", weight: "225 lbs", rest: "120s", completed: true },
    { name: "Romanian Deadlift", sets: "3×10", weight: "185 lbs", rest: "90s", completed: true },
    { name: "Leg Press", sets: "3×12", weight: "360 lbs", rest: "75s", completed: false },
    { name: "Leg Curls", sets: "3×12", weight: "90 lbs", rest: "60s", completed: false },
    { name: "Calf Raises", sets: "4×15", weight: "135 lbs", rest: "45s", completed: false },
  ]},
  { day: "Thursday — Push", completed: false, exercises: [
    { name: "Incline Bench Press", sets: "4×8", weight: "155 lbs", rest: "90s", completed: false },
    { name: "DB Shoulder Press", sets: "3×10", weight: "50 lbs", rest: "75s", completed: false },
    { name: "Cable Flyes", sets: "3×15", weight: "25 lbs", rest: "45s", completed: false },
    { name: "Arnold Press", sets: "3×10", weight: "35 lbs", rest: "60s", completed: false },
    { name: "Skull Crushers", sets: "3×12", weight: "55 lbs", rest: "60s", completed: false },
  ]},
  { day: "Friday — Pull", completed: false, exercises: [
    { name: "Pull-ups", sets: "4×8", weight: "BW+25", rest: "90s", completed: false },
    { name: "T-Bar Rows", sets: "3×10", weight: "90 lbs", rest: "75s", completed: false },
    { name: "Cable Rows", sets: "3×12", weight: "100 lbs", rest: "60s", completed: false },
    { name: "Rear Delt Flyes", sets: "3×15", weight: "15 lbs", rest: "45s", completed: false },
    { name: "Hammer Curls", sets: "3×12", weight: "35 lbs", rest: "60s", completed: false },
  ]},
  { day: "Saturday — Legs", completed: false, exercises: [
    { name: "Front Squats", sets: "4×8", weight: "185 lbs", rest: "120s", completed: false },
    { name: "Walking Lunges", sets: "3×12", weight: "50 lbs", rest: "75s", completed: false },
    { name: "Hip Thrusts", sets: "3×12", weight: "225 lbs", rest: "75s", completed: false },
    { name: "Leg Extensions", sets: "3×15", weight: "80 lbs", rest: "45s", completed: false },
    { name: "Seated Calf Raises", sets: "4×15", weight: "90 lbs", rest: "45s", completed: false },
  ]},
];

export default function MemberWorkouts() {
  const totalExercises = days.reduce((s, d) => s + d.exercises.length, 0);
  const completedExercises = days.reduce((s, d) => s + d.exercises.filter(e => e.completed).length, 0);
  const completionRate = Math.round((completedExercises / totalExercises) * 100);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Workout Plan</h2>
          <p className="text-muted-foreground text-sm mt-1">Push/Pull/Legs — assigned by Coach Marcus</p>
        </div>
      </div>

      {/* Progress */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="glass-card p-5">
          <p className="metric-label">Weekly Progress</p>
          <div className="flex items-end gap-2 mt-2">
            <p className="stat-value">{completionRate}%</p>
            <p className="text-xs text-muted-foreground mb-1">{completedExercises}/{totalExercises} exercises</p>
          </div>
          <div className="h-1.5 rounded-full bg-secondary mt-3 overflow-hidden">
            <div className="h-full rounded-full bg-primary transition-all duration-700" style={{ width: `${completionRate}%` }} />
          </div>
        </div>
        <div className="glass-card p-5">
          <p className="metric-label">Current Week</p>
          <p className="stat-value mt-2">Week 6</p>
          <p className="text-xs text-muted-foreground mt-1">of 8 week program</p>
        </div>
        <div className="glass-card p-5">
          <p className="metric-label">Volume This Week</p>
          <p className="stat-value mt-2">42,850</p>
          <p className="text-xs text-success mt-1 font-medium">+8% vs last week</p>
        </div>
      </div>

      <div className="space-y-4">
        {days.map((d, di) => (
          <div key={d.day} className={`glass-card p-5 ${d.completed ? "border-success/10" : ""}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold font-display text-[15px] flex items-center gap-2">
                <Dumbbell className="w-4 h-4 text-primary" />{d.day}
              </h3>
              {d.completed ? (
                <span className="text-2xs px-2.5 py-1 rounded-full font-medium text-success bg-success/10 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Completed
                </span>
              ) : (
                <span className="text-2xs text-muted-foreground">
                  {d.exercises.filter(e => e.completed).length}/{d.exercises.length} done
                </span>
              )}
            </div>
            <div className="space-y-1.5">
              {d.exercises.map((e, i) => (
                <div key={i} className={`flex items-center justify-between p-3 rounded-lg transition-colors ${e.completed ? "bg-success/5" : "bg-secondary/20 hover:bg-secondary/30"}`}>
                  <div className="flex items-center gap-3">
                    {e.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-border/50 shrink-0" />
                    )}
                    <p className={`text-sm font-medium ${e.completed ? "text-muted-foreground" : ""}`}>{e.name}</p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="font-mono">{e.sets}</span>
                    <span className="px-2 py-0.5 rounded bg-secondary text-2xs">{e.weight}</span>
                    <span className="hidden sm:flex items-center gap-1"><Clock className="w-3 h-3" />{e.rest}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
