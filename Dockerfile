FROM php:8.3-apache
COPY . /var/www/html/
# Render supplies the port in $PORT
CMD sed -i "s/Listen 80/Listen ${PORT:-80}/" /etc/apache2/ports.conf && sed -i "s/:80>/:${PORT:-80}>/" /etc/apache2/sites-enabled/000-default.conf && apache2-foreground
