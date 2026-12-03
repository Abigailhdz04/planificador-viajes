FROM node:20-slim AS build
WORKDIR /app
COPY package.json package-lock.json .npmrc ./
RUN npm ci
COPY . .
# environment.ts no se versiona, pero angular.json exige que exista para reemplazarlo.
RUN cp src/environments/environment.prod.ts src/environments/environment.ts
RUN npm run build:prod

FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist/browser /srv
