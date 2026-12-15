

import cookieParser from 'cookie-parser'
import swaggerUi from 'swagger-ui-express'
import swaggerSpec from './swagger.js'
import authRoutes from './routes/authRoutes.js'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import connectDB from './config/db.js'

dotenv.config()

const app = express()

app.use(helmet())
app.use(cookieParser())
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:5174',
  ],
  credentials: true,
}))

app.use(express.json({ limit: '10kb' }))
app.use('/api/auth', authRoutes)
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Thought Frameworks backend is running!',
  })
})

const startServer = async () => {
  await connectDB()

  const PORT = process.env.PORT || 5001

  app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`)
  })
}

startServer()
