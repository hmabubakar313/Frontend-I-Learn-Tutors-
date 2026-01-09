# =========================
# Build stage
# =========================
FROM node:20-slim AS builder

WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the app
RUN npm run build


# =========================
# Production stage
# =========================
FROM nginx:alpine

# Copy built assets from builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx config template (uses $PORT)
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

# Expose port (informational only)
EXPOSE 8080

# Start nginx (Railway injects PORT automatically)
CMD ["nginx", "-g", "daemon off;"]
