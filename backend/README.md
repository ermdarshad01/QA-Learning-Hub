# Backend deployment

The backend is an Express app and can be deployed as its own Vercel project.

1. Import this repository into Vercel and set the project **Root Directory** to
   `backend`.
2. Deploy with the detected Express settings. The health endpoint is available
   at `https://<backend-deployment>.vercel.app/api/health`.
3. In the frontend Vercel project, set the build environment variable
   `VITE_API_URL` to `https://<backend-deployment>.vercel.app/api`, then
   redeploy the frontend.

When `VITE_API_URL` is not set, the frontend uses
`http://localhost:5000/api` for local development.
