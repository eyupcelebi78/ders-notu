# Yayındaki site (Railway): site/ klasörünü olduğu gibi sunar
FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY site /srv
