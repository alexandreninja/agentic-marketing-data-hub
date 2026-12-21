FROM node:24-alpine
WORKDIR /app
COPY --chown=node:node package.json ./
COPY --chown=node:node data ./data
COPY --chown=node:node frontend ./frontend
COPY --chown=node:node scripts ./scripts
RUN chown node:node /app
USER node
RUN node scripts/build.mjs
ENV BIND_ADDRESS=0.0.0.0 PORT=8080
EXPOSE 8080
CMD ["node", "scripts/server.mjs"]
