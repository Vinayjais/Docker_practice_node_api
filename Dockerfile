# Use official Node image
FROM node:18-alpine

# Create app directory
WORKDIR /app

# Copy package files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy remaining files
COPY . .

RUN npm install pm2 -g

# Expose port
EXPOSE 3000

# Start app
CMD ["pm2-runtime", "ecosystem.config.js"]
