FROM node:22.16.0-alpine AS builder

WORKDIR /app
COPY ["./package.json", "./package-lock.json", "/app/"]
RUN npm install

FROM node:22.16.0-alpine
WORKDIR /app
COPY --from=builder ["/app/node_modules", "/app/node_modules"]
COPY ./src/ /app/src
ENTRYPOINT [ "node", "./src/index.js" ]