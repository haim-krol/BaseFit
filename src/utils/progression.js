export function dayToWeek(day){
  const d = Math.max(1, Math.min(84, day))
  return Math.ceil(d/7)
}

export function weekSettings(week){
  if(week<=2) return { sets:2, reps:'8-10', plank:10 }
  if(week<=4) return { sets: Math.random()<0.5?2:3, reps:'10-12', plank:15 }
  if(week<=8) return { sets:3, reps:'10-12', plank:25 }
  return { sets:3, reps:'12-15', plank:35 }
}

export function todayTypeForDay(day){
  // Simple schedule: 3 workouts per week A/B alternating, rest/walk days in between
  const w = ((day-1)%7)+1 // day of week 1-7
  // plan: Mon Workout, Tue Walk/Rest, Wed Workout, Thu Walk/Rest, Fri Workout, Sat Walk, Sun Rest
  if(w===1) return 'Workout' // Mon
  if(w===3) return 'Workout' // Wed
  if(w===5) return 'Workout' // Fri
  if(w===2||w===4||w===6) return 'Walk'
  return 'Rest'
}
