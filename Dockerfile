# Imagen base
FROM node:18

# Seteamos directorio de trabajo
WORKDIR /app

# Copiamos package.json y package-lock.json
COPY package*.json ./

# Instalamos dependencias
RUN npm install --production

# Copiamos el resto del código
COPY . .

# Exponemos el puerto (Render lo va a mapear automáticamente)
EXPOSE 3000

# Comando de inicio
CMD ["npm", "start"]
