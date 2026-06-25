import express from 'express'
import mongoose from 'mongoose'
import usersRouter from './routes/users.js'
import teamsRouter from './routes/teams.js'
import activitiesRouter from './routes/activities.js'
import leaderboardRouter from './routes/leaderboard.js'
import workoutsRouter from './routes/workouts.js'

const app = express()
const port = process.env.PORT ? Number(process.env.PORT) : 8000
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit'
const codespaceName = process.env.CODESPACE_NAME
const localUrl = `http://localhost:${port}`
const codespacesUrl = codespaceName
  ? `https://${codespaceName}-8000.githubpreview.dev`
  : localUrl
const apiBaseUrl = process.env.API_BASE_URL || codespacesUrl

app.use(express.json())

app.get('/health', (req, res) => {
  res.json({ status: 'ok', env: process.env.NODE_ENV || 'development' })
})

app.get('/api/config', (req, res) => {
  res.json({ apiBaseUrl, port, codespaceName: codespaceName || null })
})

app.use('/api/users', usersRouter)
app.use('/api/teams', teamsRouter)
app.use('/api/activities', activitiesRouter)
app.use('/api/leaderboard', leaderboardRouter)
app.use('/api/workouts', workoutsRouter)

mongoose
  .connect(mongoUri)
  .then(() => {
    app.listen(port, () => {
      console.log(`OctoFit backend listening on ${localUrl}`)
      console.log(`MongoDB connected at ${mongoUri}`)
      console.log(`API base URL is ${apiBaseUrl}`)
    })
  })
  .catch((error) => {
    console.error('Failed to connect to MongoDB:', error)
    process.exit(1)
  })
