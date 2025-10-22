# 🍀 Celtic Motors - Instrucciones de Despliegue

## 📋 Enlaces Requeridos

### 🔗 Repositorio GitHub
```
https://github.com/tu-usuario/celtic-motors
```

### 🌐 Página Web Desplegada
```
https://tu-usuario.github.io/celtic-motors
```

## 🚀 Pasos para Crear el Repositorio

1. **Crear repositorio en GitHub:**
   - Ve a https://github.com/new
   - Nombre: `celtic-motors`
   - Descripción: "🍀 Tienda de autos irlandesa con programación funcional"
   - Marca como público
   - Inicializa con README

2. **Subir archivos:**
```bash
git init
git add .
git commit -m "🍀 Initial commit: Celtic Motors con programación funcional"
git branch -M main
git remote add origin https://github.com/tu-usuario/celtic-motors.git
git push -u origin main
```

## 🌐 Despliegue en GitHub Pages

1. **Activar GitHub Pages:**
   - Ve a Settings > Pages
   - Source: Deploy from a branch
   - Branch: main
   - Folder: / (root)
   - Save

2. **Acceder a la página:**
   - URL: `https://tu-usuario.github.io/celtic-motors`
   - Tiempo de despliegue: 5-10 minutos

## 🔧 Alternativas de Despliegue

### Netlify
1. Conecta tu repositorio GitHub
2. Build command: (vacío)
3. Publish directory: /
4. Deploy

### Vercel
1. Importa desde GitHub
2. Framework: Other
3. Deploy

## ✅ Verificación

- [ ] Repositorio creado en GitHub
- [ ] Archivos subidos correctamente
- [ ] GitHub Pages activado
- [ ] Página accesible en el navegador
- [ ] Búsqueda funciona correctamente
- [ ] Filtros de precio funcionan
- [ ] Diseño responsive funciona
- [ ] Tema irlandés se ve correctamente

## 🎯 Funcionalidades a Verificar

1. **Búsqueda por texto:**
   - Buscar "Ford" → Debe mostrar vehículos Ford
   - Buscar "BMW" → Debe mostrar vehículos BMW

2. **Filtros de precio:**
   - Precio mínimo: 500000 → Debe filtrar vehículos caros
   - Precio máximo: 400000 → Debe filtrar vehículos baratos

3. **Combinación de filtros:**
   - Buscar "Audi" + Precio máximo 700000
   - Debe mostrar solo Audis dentro del rango

4. **Diseño:**
   - Colores verdes y naranjas irlandeses
   - Emojis celtas (🍀)
   - Responsive en móvil

## 📱 Testing en Diferentes Dispositivos

- [ ] Desktop (1920x1080)
- [ ] Tablet (768x1024)
- [ ] Móvil (375x667)
- [ ] Navegadores: Chrome, Firefox, Safari, Edge

## 🐛 Solución de Problemas

### Si la página no carga:
1. Verifica que GitHub Pages esté activado
2. Espera 10-15 minutos para el despliegue
3. Verifica la URL correcta

### Si los filtros no funcionan:
1. Abre la consola del navegador (F12)
2. Verifica que no hay errores JavaScript
3. Prueba las funciones en la consola

### Si el diseño se ve mal:
1. Verifica que todos los archivos CSS estén subidos
2. Limpia la caché del navegador
3. Verifica que las fuentes se cargan correctamente

## 📞 Soporte

Si tienes problemas:
1. Revisa la consola del navegador
2. Verifica que todos los archivos estén en el repositorio
3. Asegúrate de que GitHub Pages esté activado

---

*¡Que la suerte irlandesa esté contigo! 🍀*
