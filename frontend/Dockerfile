FROM node:22-slim

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

# Bind Vite to 0.0.0.0 to enable local port forwarding from Docker container
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
