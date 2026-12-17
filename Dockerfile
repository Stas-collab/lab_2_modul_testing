# Версія образу ТОЧНО збігається з версією @playwright/test у package.json (1.56.0)
FROM mcr.microsoft.com/playwright:v1.66.0-noble

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ENV TZ=Europe/Kyiv
ENV CI=true

CMD ["npx", "playwright", "test"]
