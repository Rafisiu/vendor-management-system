# Dokploy Deployment Guide

This project is configured for deployment on Dokploy using Docker and Docker Compose.

## Files Included

- `Dockerfile`: Builds and packages the React application
- `docker-compose.yml`: Defines the service configuration for Dokploy
- `.dockerignore`: Specifies files to exclude during Docker build

## Deployment Steps for Dokploy

### Option 1: Using Git Repository (Recommended)

1. Push this repository to a Git provider (GitHub, GitLab, Bitbucket, etc.)
2. In Dokploy:
   - Go to "Applications" and click "Add Application"
   - Select your Git provider and authenticate if needed
   - Choose your repository
   - Select "Docker Compose" as the deployment method
   - Point to the `docker-compose.yml` file in the root directory
   - Set any environment variables if required
   - Configure the domain/reverse proxy as needed
   - Click "Deploy"

### Option 2: Using Docker Compose Directly

1. Make sure you have Docker and Docker Compose installed on your server
2. Clone this repository to your server
3. Navigate to the project directory
4. Run the following commands:

```bash
docker-compose up -d
```

## Port Configuration

- The application will be accessible on port 7000 inside the container
- The docker-compose file maps the host port to container port 7000
- If using Dokploy's reverse proxy, you'll access the app via your domain

## Build Process

The Dockerfile will:
1. Install dependencies
2. Build the React application using `npm run build`
3. Serve the production build using the `serve` package
4. Start the server on port 7000

## Environment Variables

Currently no environment variables are required, but if you need any, you can add them in Dokploy's interface.

## Health Check

The application serves static files, so there's no specific health check endpoint. The root path `/` can serve as the health check.

## Troubleshooting

If the application fails to start:

1. Check the container logs:
   ```bash
   docker logs tdi-vms
   ```

2. Ensure the build completed successfully:
   ```bash
   npm run build
   ```

3. Verify the port configuration matches what's expected by Dokploy.