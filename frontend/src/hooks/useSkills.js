import { useState, useEffect } from 'react'
import { getSkills } from '../services/api'

export function useSkills() {
  const [skills,  setSkills]  = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    getSkills()
      .then(data  => setSkills(data))
      .catch(err  => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return { skills, loading, error }
}
