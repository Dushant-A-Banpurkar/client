// import { createServerFn } from '@tanstack/react-start'
// import { getWebRequest } from '@tanstack/react-start/server'
// import { redis } from './redis'

// export const getAuthUser = createServerFn({ method: 'GET' })
//   .handler(async () => {
//     const request = getWebRequest()
//     const sessionCookie = request?.headers.get('cookie') // Get session ID from cookies
    
//     if (!sessionCookie) return null

//     // Logic to parse cookie and find session in Redis
//     const sessionId = parseSessionId(sessionCookie)
//     const user = await redis.get(`session:${sessionId}`)
    
//     return user ? JSON.parse(user) : null
//   })
