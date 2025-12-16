#build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .
RUN npm run build

#production stage
FROM node:18-alpine AS production
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/dist ./dist
COPY package.json package-lock.json ./  
RUN npm install --only=production
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]

