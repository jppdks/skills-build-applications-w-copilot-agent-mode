import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
  res.json({ users: [] })
})

router.post('/', (req, res) => {
  res.status(201).json({ created: true, user: req.body })
})

export default router
