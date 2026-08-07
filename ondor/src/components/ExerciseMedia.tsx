import { useState } from 'react'
import type { Exercise } from '../types'
import ExercisePose from './ExercisePose'

interface ExerciseMediaProps {
  exercise: Exercise
  variant?: 'hero' | 'thumb'
}

/** Shows the exercise's real photo/gif if the file exists at exercise.image;
 *  otherwise falls back to an illustrated pose diagram (better than plain emoji).
 *  Dropping a file into /public/exercises/{id}.jpg "just works" — no code
 *  changes needed per exercise. */
export default function ExerciseMedia({ exercise, variant = 'hero' }: ExerciseMediaProps) {
  const [failed, setFailed] = useState(false)
  const showImage = exercise.image && !failed

  if (variant === 'thumb') {
    return (
      <span className="w-11 h-11 rounded-xl overflow-hidden shrink-0">
        {showImage ? (
          <img
            src={exercise.image}
            alt={exercise.name}
            className="w-full h-full object-cover"
            onError={() => setFailed(true)}
            loading="lazy"
          />
        ) : (
          <ExercisePose exercise={exercise} size={44} />
        )}
      </span>
    )
  }

  return (
    <div className="h-52 relative overflow-hidden bg-grad-primary flex items-center justify-center">
      {showImage ? (
        <img src={exercise.image} alt={exercise.name} className="w-full h-full object-cover absolute inset-0" onError={() => setFailed(true)} />
      ) : (
        <div className="bg-white/15 rounded-2xl p-2">
          <ExercisePose exercise={exercise} size={140} />
        </div>
      )}
      <span className="absolute top-4 right-4 text-[11px] font-semibold bg-white/20 text-white px-3 py-1 rounded-full backdrop-blur">
        {exercise.category}
      </span>
    </div>
  )
}
