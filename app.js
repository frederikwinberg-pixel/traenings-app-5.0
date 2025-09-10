const { useState } = React;

function WorkoutApp() {
  const [days, setDays] = useState([
    {
      name: "Upper A",
      exercises: [
        { name: "Seated Flat Chest Press", kg: 35, reps: 8, sets: [8, 8, 8] },
        { name: "Seated Row", kg: 62, reps: 8, sets: [8, 8, 8] },
      ],
    },
    {
      name: "Upper B",
      exercises: [
        { name: "Pec Fly", kg: 57, reps: 10, sets: [10, 10, 10] },
        { name: "Incline DB Press", kg: 38, reps: 8, sets: [8, 8, 8] },
      ],
    },
  ]);

  // Tilføj ny dag
  const addDay = () => {
    const newDay = { name: "Ny dag", exercises: [] };
    setDays([...days, newDay]);
  };

  // Tilføj øvelse
  const addExercise = (dayIndex) => {
    const newExercise = { name: "Ny øvelse", kg: 0, reps: 8, sets: [8] };
    const updatedDays = [...days];
    updatedDays[dayIndex].exercises.push(newExercise);
    setDays(updatedDays);
  };

  // Opdater øvelse
  const updateExercise = (dayIndex, exIndex, field, value) => {
    const updatedDays = [...days];
    updatedDays[dayIndex].exercises[exIndex][field] = value;
    setDays(updatedDays);
  };

  // Tilføj set
  const addSet = (dayIndex, exIndex) => {
    const updatedDays = [...days];
    updatedDays[dayIndex].exercises[exIndex].sets.push(
      updatedDays[dayIndex].exercises[exIndex].reps
    );
    setDays(updatedDays);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Workout Tracker 💪</h1>
      {days.map((day, dayIndex) => (
        <div key={dayIndex} className="bg-gray-800 p-4 rounded-xl mb-6 shadow">
          <div className="flex justify-between items-center mb-2">
            <input
              type="text"
              value={day.name}
              onChange={(e) => {
                const updated = [...days];
                updated[dayIndex].name = e.target.value;
                setDays(updated);
              }}
              className="bg-transparent border-b border-gray-600 focus:outline-none text-xl font-semibold"
            />
            <button
              onClick={() => addExercise(dayIndex)}
              className="bg-blue-600 px-2 py-1 rounded text-sm"
            >
              + Øvelse
            </button>
          </div>

          {day.exercises.map((ex, exIndex) => (
            <div
              key={exIndex}
              className="bg-gray-700 p-3 rounded mb-3 flex flex-col gap-2"
            >
              <input
                type="text"
                value={ex.name}
                onChange={(e) =>
                  updateExercise(dayIndex, exIndex, "name", e.target.value)
                }
                className="bg-transparent border-b border-gray-500 focus:outline-none font-medium"
              />

              <div className="flex gap-2">
                <input
                  type="number"
                  value={ex.kg}
                  onChange={(e) =>
                    updateExercise(dayIndex, exIndex, "kg", Number(e.target.value))
                  }
                  className="w-16 bg-gray-600 rounded px-2"
                />
                <span>kg</span>

                <input
                  type="number"
                  value={ex.reps}
                  onChange={(e) =>
                    updateExercise(dayIndex, exIndex, "reps", Number(e.target.value))
                  }
                  className="w-12 bg-gray-600 rounded px-2"
                />
                <span>reps</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {ex.sets.map((s, i) => (
                  <span
                    key={i}
                    className="bg-gray-500 px-3 py-1 rounded text-sm"
                  >
                    {s}
                  </span>
                ))}
                <button
                  onClick={() => addSet(dayIndex, exIndex)}
                  className="bg-green-600 px-2 rounded text-sm"
                >
                  + Set
                </button>
              </div>
            </div>
          ))}
        </div>
      ))}
      <button
        onClick={addDay}
        className="bg-purple-600 px-4 py-2 rounded font-semibold"
      >
        + Dag
      </button>
    </div>
  );
}

ReactDOM.render(<WorkoutApp />, document.getElementById("root"));
