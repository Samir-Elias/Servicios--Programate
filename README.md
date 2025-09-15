# prograMate - Plataforma Modular para Negocios Locales

![prograMate Logo](https://via.placeholder.com/200x80/22c55e/ffffff?text=prograMate)

## 🚀 Descripción

**prograMate** es una plataforma modular que aloja múltiples soluciones digitales para negocios locales diversos (verdulería, peluquería, restaurantes, servicios de reserva, etc.) bajo un mismo portal. Cada cliente accede a su módulo específico escaneando un QR que redirige a esa sección particular, con opción de navegar al portal general para descubrir otros servicios.

## ✨ Características Principales

### 🏪 **Módulos de Negocio**
- **Verdulería** 🥬 - Catálogo de frutas y verduras frescas
- **Peluquería** 💇‍♀️ - Sistema de citas y servicios de belleza
- **Restaurante** 🍽️ - Menú digital y pedidos online
- **Reservas** 📅 - Sistema de reservas para cualquier tipo de negocio

### 📱 **Plataformas**
- **Backend**: Spring Boot con MongoDB (NoSQL)
- **Frontend Web**: React con TypeScript y Tailwind CSS
- **App Móvil**: React Native con Expo
- **Navegación**: Basada en QR para acceso directo a módulos

### 🔧 **Tecnologías**

#### Backend
- **Java 17** con Spring Boot 3.2.0
- **MongoDB** para persistencia NoSQL
- **Spring Security** con JWT para autenticación
- **Spring Data MongoDB** para repositorios
- **Firebase Admin SDK** para notificaciones push
- **Twilio** para integración WhatsApp
- **Google ZXing** para generación de códigos QR

#### Frontend Web
- **React 18** con TypeScript
- **Tailwind CSS** para estilos
- **React Router** para navegación
- **Axios** para peticiones HTTP
- **React Hot Toast** para notificaciones
- **Lucide React** para iconos

#### App Móvil
- **React Native** con Expo
- **TypeScript** para tipado
- **React Navigation** para navegación
- **React Native Paper** para UI
- **AsyncStorage** para persistencia local
- **Expo Camera** para escáner QR

## 🏗️ Arquitectura

```
prograMate/
├── backend/                 # Spring Boot API
│   ├── src/main/java/
│   │   └── com/programate/
│   │       ├── config/      # Configuraciones
│   │       ├── controller/  # Controladores REST
│   │       ├── dto/         # Data Transfer Objects
│   │       ├── model/       # Entidades MongoDB
│   │       ├── repository/  # Repositorios NoSQL
│   │       ├── security/    # Configuración JWT
│   │       └── service/     # Lógica de negocio
│   └── src/main/resources/
│       └── application.yml  # Configuración
├── frontend/               # React Web App
│   ├── src/
│   │   ├── components/     # Componentes reutilizables
│   │   ├── contexts/       # Context API
│   │   ├── pages/          # Páginas principales
│   │   ├── services/       # Servicios API
│   │   └── styles/         # Estilos globales
│   └── package.json
├── mobile/                 # React Native App
│   ├── src/
│   │   ├── screens/        # Pantallas de la app
│   │   ├── navigation/     # Navegación
│   │   ├── contexts/       # Context API
│   │   └── services/       # Servicios API
│   └── App.tsx
└── docs/                   # Documentación
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- **Java 17** o superior
- **Node.js 18** o superior
- **MongoDB** 5.0 o superior
- **Maven 3.6** o superior
- **Expo CLI** (para la app móvil)

### 1. Clonar el Repositorio
```bash
git clone https://github.com/tu-usuario/programate.git
cd programate
```

### 2. Configurar Backend

```bash
cd backend
```

#### Configurar MongoDB
```bash
# Instalar MongoDB (Ubuntu/Debian)
sudo apt-get install mongodb

# O usar Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

#### Configurar Variables de Entorno
Crear archivo `src/main/resources/application-dev.yml`:
```yaml
spring:
  data:
    mongodb:
      uri: mongodb://localhost:27017/programate-dev
  
  security:
    jwt:
      secret: tu-secreto-jwt-muy-seguro
      expiration: 86400000

firebase:
  project-id: tu-proyecto-firebase
  credentials-path: /ruta/a/tu/firebase-credentials.json

whatsapp:
  account-sid: tu-twilio-account-sid
  auth-token: tu-twilio-auth-token
  from-number: +1234567890
```

#### Ejecutar Backend
```bash
mvn spring-boot:run
```

El backend estará disponible en `http://localhost:8080`

### 3. Configurar Frontend Web

```bash
cd frontend
npm install
```

#### Configurar Variables de Entorno
Crear archivo `.env`:
```env
REACT_APP_API_URL=http://localhost:8080/api
```

#### Ejecutar Frontend
```bash
npm start
```

El frontend estará disponible en `http://localhost:3000`

### 4. Configurar App Móvil

```bash
cd mobile
npm install
```

#### Ejecutar App Móvil
```bash
# Instalar Expo CLI globalmente
npm install -g @expo/cli

# Iniciar el servidor de desarrollo
npx expo start

# Para Android
npx expo start --android

# Para iOS
npx expo start --ios
```

## 📱 Uso de la Aplicación

### Para Clientes
1. **Escanear QR**: Usa la app móvil para escanear códigos QR en negocios locales
2. **Navegar Módulos**: Accede directamente al módulo específico del negocio
3. **Hacer Pedidos**: Explora catálogos, agrega productos al carrito y realiza pedidos
4. **Recibir Notificaciones**: Obtén actualizaciones sobre el estado de tus pedidos

### Para Negocios
1. **Registrarse**: Crea una cuenta y registra tu negocio
2. **Configurar Módulos**: Selecciona qué módulos activar según tu tipo de negocio
3. **Generar QR**: Obtén códigos QR únicos para cada módulo
4. **Gestionar Pedidos**: Recibe y gestiona pedidos desde el dashboard

## 🔧 API Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrarse
- `POST /api/auth/google` - Login con Google
- `GET /api/auth/me` - Obtener usuario actual

### Negocios
- `GET /api/businesses` - Listar negocios
- `GET /api/businesses/{id}` - Obtener negocio por ID
- `GET /api/businesses/qr/{qrCode}` - Obtener negocio por QR
- `POST /api/businesses` - Crear negocio
- `PUT /api/businesses/{id}` - Actualizar negocio

### Productos
- `GET /api/products/business/{businessId}` - Productos por negocio
- `GET /api/products/business/{businessId}/module/{moduleType}` - Productos por módulo
- `POST /api/products` - Crear producto
- `PUT /api/products/{id}` - Actualizar producto

### Pedidos
- `POST /api/orders` - Crear pedido
- `GET /api/orders/my-orders` - Mis pedidos
- `GET /api/orders/business/{businessId}` - Pedidos por negocio
- `PUT /api/orders/{id}/status` - Actualizar estado del pedido

## 🔐 Seguridad

- **Autenticación JWT** con tokens seguros
- **Autorización basada en roles** (USER, BUSINESS_OWNER, ADMIN)
- **Validación de datos** en todos los endpoints
- **CORS configurado** para desarrollo y producción
- **Encriptación de contraseñas** con BCrypt

## 📊 Base de Datos NoSQL

### Colecciones MongoDB
- **users** - Información de usuarios
- **businesses** - Datos de negocios
- **products** - Catálogo de productos
- **orders** - Pedidos y transacciones

### Características NoSQL
- **Flexibilidad** en estructura de datos
- **Escalabilidad** horizontal
- **Consultas complejas** con agregaciones
- **Índices optimizados** para búsquedas

## 🚀 Despliegue

### Backend (Heroku/AWS)
```bash
# Crear archivo Procfile
echo "web: java -jar target/programate-backend-0.0.1-SNAPSHOT.jar" > Procfile

# Desplegar
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
# Build para producción
npm run build

# Desplegar
vercel --prod
```

### App Móvil (Expo)
```bash
# Build para producción
expo build:android
expo build:ios

# Publicar en stores
expo publish
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👥 Equipo

- **Desarrollador Principal**: [Tu Nombre]
- **Backend**: Spring Boot + MongoDB
- **Frontend**: React + TypeScript
- **Mobile**: React Native + Expo

## 📞 Soporte

Para soporte, envía un email a soporte@programate.com o crea un issue en GitHub.

---

**prograMate** - Revolucionando los negocios locales con tecnología modular 🚀
