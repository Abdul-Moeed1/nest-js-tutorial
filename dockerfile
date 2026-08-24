FROM node:24.19.0-alpine AS builder
WORKDIR /app
COPY . .
RUN npm install --omit=dev
RUN npm run build

FROM node:24.19.0-alpine AS runner
WORKDIR /app
COPY --from=builder  ./app/dist /dist
COPY --from=builder  ./app/node_modules /node_modules
RUN ["npm" , "start"]
