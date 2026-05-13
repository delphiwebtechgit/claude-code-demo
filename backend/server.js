const express = require('express')
const cors    = require('cors')

const profileRoutes  = require('./routes/profile')
const projectRoutes  = require('./routes/projects')
const skillRoutes    = require('./routes/skills')
const contactRoutes  = require('./routes/contact')

const app  = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/api/profile',  profileRoutes)
app.use('/api/projects', projectRoutes)
app.use('/api/skills',   skillRoutes)
app.use('/api/contact',  contactRoutes)

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

app.use((req, res) => res.status(404).json({ error: 'Not found' }))

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`))
