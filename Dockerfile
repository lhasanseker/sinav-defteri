FROM node:22-alpine

WORKDIR /app

COPY sunucu.mjs ./
COPY app ./app

ENV HOST=0.0.0.0
ENV PORT=4173

EXPOSE 4173

USER node

CMD ["node", "sunucu.mjs"]
