FROM node:20-alpine AS deps
WORKDIR /app
RUN apk add --no-cache python3 make g++
COPY package*.json ./
RUN npm ci --omit=dev

FROM node:20-alpine
LABEL org.opencontainers.image.title="NexisStatus" \
      org.opencontainers.image.description="Self-hosted status page for bots and game servers" \
      org.opencontainers.image.authors="Nexis" \
      org.opencontainers.image.source="https://github.com/nexisdev-1/nexis-status" \
      org.opencontainers.image.licenses="MIT"
WORKDIR /app
ENV NODE_ENV=production DATA_DIR=/app/data PORT=3000
COPY --from=deps /app/node_modules ./node_modules
COPY package.json ./
COPY src ./src
COPY public ./public
RUN mkdir -p /app/data && chown -R node:node /app
USER node
EXPOSE 3000
VOLUME ["/app/data"]
CMD ["node", "src/index.js"]
