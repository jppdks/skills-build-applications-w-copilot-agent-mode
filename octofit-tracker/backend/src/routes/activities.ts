import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
  res.json({ activities: [] })
})

router.post('/', (req, res) => {
  res.status(201).json({ created: true, activity: req.body })
})

export default router
