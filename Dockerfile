FROM node:22-alpine AS builder

WORKDIR /app

# firstly copy only only dependencies-files (for Docker layer caching)
COPY package.json package-lock.json ./
RUN npm ci

# Copy all other source code
COPY . .

# Pass the backend URL to vite build stage
ARG VITE_API_BASE_URL=http://localhost:8080
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

RUN npm run build

# static distribution with Nginx
FROM nginx:alpine

# rewrite standard nginx config to nginx.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]