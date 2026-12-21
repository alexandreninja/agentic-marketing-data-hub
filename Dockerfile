FROM node:24-alpine
WORKDIR /app
COPY --chown=node:node package.json package-lock.json LICENSE-DEVELOPER.txt ./
COPY --chown=node:node data ./data
COPY --chown=node:node frontend ./frontend
COPY --chown=node:node developer ./developer
COPY --chown=node:node connectors ./connectors
COPY --chown=node:node infra ./infra
COPY --chown=node:node docs/API.md docs/API.en.md ./docs/
COPY --chown=node:node portal ./portal
COPY --chown=node:node docs/visual/dashboard.svg docs/visual/icon-*.png docs/visual/thumbnail.*.png ./docs/visual/
COPY --chown=node:node review/screenshots/*-en.png ./review/screenshots/
COPY --chown=node:node review/screenshots/atlantico.png review/screenshots/movimento.png ./review/screenshots/
COPY --chown=node:node review/screenshots/executive.png review/screenshots/databuilder-light.png ./review/screenshots/
COPY --chown=node:node tests/model.test.mjs ./tests/model.test.mjs
COPY --chown=node:node scripts ./scripts
RUN chown node:node /app
USER node
RUN npm ci
RUN node scripts/build.mjs
ENV BIND_ADDRESS=0.0.0.0 PORT=8080
EXPOSE 8080
CMD ["node", "scripts/server.mjs"]
