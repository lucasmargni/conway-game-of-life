# Aplicación móvil con servidor

Este proyecto consiste en el desarrollo de una aplicación móvil realizada en el marco académico de la materia **Laboratorio de Programación** de la Licenciatura en Ciencias de la Computación. Está basado en el Juego de la Vida de Conway, en donde se permite realizar una simulación del juego y experimentar con distintos patrones que tienen comportamientos particulares dentro de él.

## Tecnologías utilizadas
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-000000?style=for-the-badge&logo=expo&logoColor=white)

## Instalación del proyecto
Siga los siguientes pasos para instalar el proyecto y poder probarlo en su computadora

Clonar el repositorio
```bash
git clone https://github.com/lucasmargni/conway-game-of-life
```

Entrar al proyecto e instalar dependencias
```bash
cd conway-game-of-life
npm install
```

## Ejecutar el proyecto
En primer lugar debemos ejecutar el servidor
```bash
npx nodemon backend/server.js
```

Luego, en una terminal diferente iniciamos la aplicación móvil
```bash
npm start
```

Para poder entrar a la aplicación necesitaremos instalar la aplicación móvil **Expo Go** y escanear el código QR que aparece en la terminal

> ⚠️ **Nota:** este proyecto se desarrolló con **Expo SDK 52**, por lo que se recomienda usar esa versión de Expo o una compatible.
