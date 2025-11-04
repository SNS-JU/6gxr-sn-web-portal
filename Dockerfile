# Use the latest LTS version of Node.js
FROM node:18-alpine
 
# Set the working directory inside the container
WORKDIR /south-web-portal
 
# Copy package.json and package-lock.json
COPY ./Frontend/package*.json ./
 
# Copy the rest of your application files
COPY ./Frontend/. .

# Install dependencies
RUN npm install

# (Optional) Ensure Vite is executable
RUN chmod +x node_modules/.bin/vite || true
 
# Expose the port your app runs on
EXPOSE 5173
 
# Define the command to run your app
CMD ["npm", "run", "dev"]