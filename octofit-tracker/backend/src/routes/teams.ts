import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
  res.json({ teams: [] })
})

router.post('/', (req, res) => {
  res.status(201).json({ created: true, team: req.body })
})

export default router
