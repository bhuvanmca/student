FROM node:20-alpine

WORKDIR /app

COPY package.json ./
COPY app.js login.html ./

EXPOSE 3000

CMD ["node", "app.js"]
