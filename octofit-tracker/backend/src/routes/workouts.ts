import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
  res.json({ workouts: [] })
})

router.post('/', (req, res) => {
  res.status(201).json({ created: true, workout: req.body })
})

export default router
