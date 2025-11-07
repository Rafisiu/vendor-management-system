FROM oven/bun:latest AS builder

WORKDIR /app

# Copy package files
COPY package.json bun.lockb* ./

# Install dependencies using bun
RUN if [ -f "bun.lockb" ]; then \
      bun install; \
    else \
      npm ci --only=production; \
    fi

# Copy source code
COPY . .

# Build the application
RUN if [ -f "bun.lockb" ]; then \
      bun run build; \
    else \
      npm run build; \
    fi

# Production stage
FROM oven/bun:latest

WORKDIR /app

# Install serve globally to serve the static files
RUN bun add -g serve

# Copy the built application from the builder stage
COPY --from=builder /app/dist ./dist

# Expose port 7000
EXPOSE 7000

# Start the application using serve on port 7000
CMD ["serve", "-s", "dist", "-l", "7000"]