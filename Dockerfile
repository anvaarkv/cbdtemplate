# Use Node.js base image
FROM node:lts-alpine3.23

# Install Python and other build tools
RUN apk add --no-cache python3 py3-pip

# Update npm to the latest version
RUN npm install -g npm@latest

# Set working directory inside container
WORKDIR /webapp

# Expose Next.js port
EXPOSE 3000

# Install dependencies (on container start if needed)
CMD ["sh", "-c", "npm install --legacy-peer-deps && npm run dev"]