# Étape 1 : Build de l'application Angular
FROM node:20-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build --prod

# Étape 2 : Serveur NGINX pour héberger l'app
FROM nginx:alpine
COPY --from=builder /app/dist/gestion-projets-angular /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
