# Usar una imagen base de Node.js para un entorno ligero
FROM node:18-alpine

# Establecer el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar los archivos de la aplicación al contenedor
COPY . .

# Exponer el puerto en el que la aplicación se ejecutará (puerto 80)
EXPOSE 80

# Comando para instalar un servidor web simple y servir los archivos
CMD npm install -g http-server && http-server . -p 80
