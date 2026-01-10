# =========================
# Build stage
# =========================
FROM node:20-slim AS builder

WORKDIR /app

COPY package*.json ./
# Ensure devDependencies (vite plugins etc.) are available for the build step
# npm ci will omit dev deps if NODE_ENV=production; explicitly include dev deps here.
RUN npm ci --include=dev

COPY . .
RUN npm run build


# =========================
# Production stage
# =========================
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

COPY nginx.conf.template /etc/nginx/nginx.conf.template

EXPOSE 8080

CMD sh -c "envsubst '\$PORT' < /etc/nginx/nginx.conf.template > /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"
