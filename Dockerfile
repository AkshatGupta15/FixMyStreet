FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm install

# RUN npm i -g serve

COPY . .

# RUN npm run build

ENV PORT=3000
ENV HOST=0.0.0.0


EXPOSE 3000

# CMD [ "serve", "-s", "dist" ]
CMD ["npm", "run", "dev"]