# =========================
# Build stage
# =========================
FROM node:20-slim AS builder

WORKDIR /app

COPY package*.json ./
# Ensure devDependencies (vite plugins etc.) are available for the build step
# npm ci will omit dev deps if NODE_ENV=production; explicitly include dev deps here.
RUN npm ci --include=dev

# Some build environments (CI or PaaS) set NODE_ENV=production which can
# prevent devDependencies from being available during image build. To be
# defensive, explicitly install the Vite plugin we rely on so the build
# won't fail if devDeps are omitted by the environment.
RUN npm i --no-save vite-tsconfig-paths@^6.0.3

COPY . .

# Declare build-time arguments for Vite env vars.
# Railway (and other CI/CD platforms) must pass these as Build Args, NOT just
# runtime env vars, because Vite bakes them into the JS bundle at build time.
ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_PUBLISHABLE_KEY

# Make them available to the RUN command
ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL
ENV VITE_SUPABASE_PUBLISHABLE_KEY=$VITE_SUPABASE_PUBLISHABLE_KEY

RUN npm run build


# =========================
# Production stage
# =========================
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

COPY nginx.conf.template /etc/nginx/nginx.conf.template

EXPOSE 8080

CMD sh -c "envsubst '\$PORT' < /etc/nginx/nginx.conf.template > /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"
