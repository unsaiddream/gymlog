# GymLog

GymLog is a backend application for tracking gym workouts.
It stores exercises, weights, sets, repetitions and dates.

## Technologies
- JavaScript
- Node.js
- Express.js

## Data storage
Workouts are stored in an in-memory array.
Each workout has a unique numeric ID.
Data is reset when the server restarts.

## Workout example
```json
{
  "id": 1,
  "exercise": "Bench Press",
  "weight": 80,
  "sets": 4,
  "reps": 10,
  "date": "2026-12-27"
}
```

## Read API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/workouts | Get all workouts |
| GET | /api/workouts/:id | Get workout by ID |
| GET | /api/workouts?search=bench | Search by exercise name |

## Model functions
- getAllWorkouts
- getWorkoutById
- createWorkout
- updateWorkout
- deleteWorkout
