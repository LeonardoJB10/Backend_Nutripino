# Frontend Nutripino

Frontend de la aplicación Nutripino desarrollado con Vite + React.

## 🚀 Características

- **React 18** con Vite para desarrollo rápido
- **React Router** para navegación
- **Axios** para comunicación con la API
- **Diseño responsivo** y moderno
- **Autenticación JWT** integrada
- **Componentes reutilizables**

## 📱 Páginas

- **Home**: Página principal con información de la app
- **Login**: Inicio de sesión de usuarios
- **Register**: Registro de nuevos usuarios
- **Dashboard**: Panel de usuario (requiere autenticación)

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build
```

## 🔧 Configuración

El frontend está configurado para conectarse con el backend en:
- **URL**: `http://localhost:4000/api`
- **Puerto**: 3000 (desarrollo)

## 📦 Dependencias

- `react`: ^18.2.0
- `react-dom`: ^18.2.0
- `react-router-dom`: ^6.8.0
- `axios`: ^1.3.0

## 🎨 Estilos

- CSS puro con variables CSS
- Diseño responsivo
- Gradientes y animaciones
- Tema moderno y profesional

## 🔐 Autenticación

- Login con email y contraseña
- Registro de nuevos usuarios
- Tokens JWT almacenados en localStorage
- Redirección automática según estado de autenticación

## 📱 Responsive

- Diseño adaptativo para móviles y tablets
- Breakpoints: 768px, 480px
- Navegación optimizada para touch