
import swaggerJsdoc from 'swagger-jsdoc'

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Thought Frameworks Authentication API',
      version: '1.0.0',
      description: 'Login and Sign Up API documentation',
    },
    servers: [
      {
        url: 'http://localhost:5001',
      },
    ],
    paths: {
      '/api/auth/signup': {
        post: {
          summary: 'Register a new user',
          tags: ['Authentication'],
          responses: {
            201: { description: 'Account created successfully' },
            400: { description: 'Invalid input' },
            409: { description: 'Email already registered' },
          },
        },
      },
      '/api/auth/login': {
        post: {
          summary: 'Login user',
          tags: ['Authentication'],
          responses: {
            200: { description: 'Login successful' },
            401: { description: 'Invalid credentials' },
          },
        },
      },
      '/api/auth/logout': {
        post: {
          summary: 'Logout user',
          tags: ['Authentication'],
          responses: {
            200: { description: 'Logged out successfully' },
          },
        },
      },
    },
  },
  apis: [],
}

const swaggerSpec = swaggerJsdoc(options)

export default swaggerSpec
