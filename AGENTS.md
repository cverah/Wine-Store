# AGENTS.md

## 1. Descripción del proyecto

Wine Store es una tienda virtual de vinos desarrollada con React y Vite.

Su objetivo es presentar el catálogo de vinos de manera atractiva, facilitar que los usuarios conozcan los productos y permitirles realizar consultas o adquirirlos mediante contacto directo por WhatsApp.

La prioridad del proyecto es ofrecer una experiencia de usuario moderna, intuitiva, visualmente atractiva y completamente adaptable a dispositivos móviles y de escritorio.

## 2. Stack tecnológico

El proyecto utiliza las siguientes tecnologías:

- React 18.
- Vite 5.
- JavaScript (ES Modules).
- Tailwind CSS 3.
- Material UI 5.
- Emotion.
- React Router DOM.
- Swiper.
- React Icons.
- Cloudinary para imágenes.

### Reglas tecnológicas

- Mantener React y Vite como tecnologías principales.
- Respetar las dependencias y versiones existentes.
- No migrar a Next.js, Astro u otros frameworks.
- No introducir nuevas librerías sin analizar primero si son realmente necesarias.
- Aprovechar los componentes y dependencias existentes antes de implementar soluciones alternativas.
- Mantener una arquitectura sencilla, reutilizable y fácil de mantener.
- Utilizar componentes funcionales y hooks de React.
- Mantener el código organizado y evitar componentes excesivamente grandes.

## 3. Objetivo principal

Mejorar integralmente la interfaz y la experiencia de usuario de Wine Store.

El resultado debe transmitir una imagen de vinoteca moderna, elegante y profesional, generando confianza y facilitando que los visitantes descubran los productos y se comuniquen mediante WhatsApp.

Las mejoras deben concentrarse en:

- Diseño visual y coherencia estética.
- Experiencia de navegación.
- Presentación del catálogo.
- Interacciones y microanimaciones.
- Adaptabilidad a diferentes tamaños de pantalla.
- Accesibilidad.
- Rendimiento.
- Compatibilidad con Safari, especialmente en dispositivos iOS.

No se busca únicamente cambiar colores o estilos CSS. Se busca mejorar la experiencia completa de navegación y descubrimiento de productos.

## 4. Dirección visual

Adoptar una identidad visual elegante, moderna y relacionada con el mundo del vino.

Considerar los siguientes lineamientos:

- Paleta cromática inspirada en tonos borgoña, vino tinto, crema, beige y colores tierra.
- Tipografías elegantes y legibles, con una jerarquía visual bien definida.
- Fotografías de productos como protagonistas del diseño.
- Espaciado consistente y composición visual equilibrada.
- Tarjetas de productos modernas.
- Botones con jerarquía visual clara.
- Fondos y secciones que aporten profundidad sin sobrecargar la interfaz.
- Diseño consistente entre todas las páginas.

Evitar diseños genéricos, excesos de gradientes, sombras exageradas, efectos innecesarios y elementos decorativos que dificulten la lectura.

La identidad visual debe transmitir calidad y elegancia sin sacrificar la facilidad de uso.

## 5. Experiencia de usuario

La navegación debe ser intuitiva y permitir que cualquier visitante pueda encontrar rápidamente los productos y contactar con la tienda.

Prioridades:

### Página principal

- Crear una sección principal visualmente atractiva.
- Comunicar claramente el propósito de la tienda.
- Incorporar llamadas a la acción para explorar el catálogo.
- Presentar productos destacados utilizando los datos existentes.
- Organizar las secciones con una jerarquía visual clara.

### Catálogo

- Mejorar la presentación de los productos.
- Mostrar fotografías con dimensiones y proporciones consistentes.
- Mostrar nombre, tipo, contenido y precio.
- Diferenciar visualmente el precio unitario y el precio por caja.
- Incorporar interacciones visuales en las tarjetas.
- Facilitar el acceso a la consulta por WhatsApp.
- Mantener una distribución ordenada en escritorio y dispositivos móviles.

### Detalle y consulta de productos

- Facilitar la visualización de la información del producto.
- Permitir que el usuario identifique claramente qué producto desea consultar.
- Preparar mensajes de WhatsApp con información del producto seleccionado.
- Mantener el número de contacto configurado actualmente.
- No alterar el funcionamiento del contacto existente sin una justificación y validación previa.

### Navegación

- Mejorar el encabezado y el menú.
- Mantener una navegación clara entre Inicio, Catálogo y Contacto.
- Incorporar estados activos y de interacción.
- Evitar menús que dificulten la navegación en pantallas pequeñas.
- Mantener accesible el contacto por WhatsApp sin obstruir el contenido.

## 6. Animaciones e interacciones

Incorporar microinteracciones que mejoren la percepción de calidad de la web.

Se pueden implementar:

- Animaciones suaves de entrada de secciones.
- Transiciones entre estados.
- Efectos hover en tarjetas y botones para dispositivos que admitan hover.
- Animaciones sutiles en imágenes.
- Indicadores visuales al interactuar con elementos.
- Transiciones en menús y navegación.
- Animaciones de desplazamiento cuando aporten valor.

Reglas:

- Las animaciones deben ser suaves y naturales.
- Evitar movimientos excesivos y efectos que distraigan.
- No utilizar animaciones que bloqueen la interacción.
- No depender exclusivamente de hover, ya que los dispositivos móviles utilizan pantallas táctiles.
- Respetar la preferencia `prefers-reduced-motion`.
- Evitar animaciones que provoquen desplazamientos inesperados del contenido.
- Priorizar las animaciones mediante CSS cuando sea suficiente.

## 7. Diseño responsive

La web debe funcionar correctamente en todos los tamaños de pantalla.

Aplicar un enfoque mobile-first.

Verificar especialmente:

- Móviles pequeños: 320 px a 375 px.
- Móviles estándar: 375 px a 430 px.
- Móviles grandes: 430 px a 600 px.
- Tablets: 600 px a 1024 px.
- Escritorios: 1024 px en adelante.

Criterios obligatorios:

- No debe existir desplazamiento horizontal accidental.
- Las imágenes deben adaptarse al contenedor.
- Las tarjetas deben reorganizarse correctamente.
- Los textos no deben cortarse ni desbordarse.
- Los botones deben ser cómodos para pantallas táctiles.
- Los menús deben adaptarse a dispositivos móviles.
- Los espacios y tamaños tipográficos deben ajustarse según el viewport.
- Los elementos flotantes no deben cubrir contenido importante.
- La navegación debe funcionar tanto en orientación vertical como horizontal.

No diseñar únicamente para una resolución específica.

## 8. Compatibilidad con Safari en iOS

La compatibilidad con Safari en iPhone y iPad es un requisito obligatorio.

Considerar:

- Utilizar HTML semántico y CSS estándar.
- Verificar que las propiedades CSS utilizadas sean compatibles con Safari.
- No depender de comportamientos exclusivos de Chrome.
- Evitar soluciones basadas en APIs experimentales sin alternativas.
- Verificar el funcionamiento de menús, botones, formularios y enlaces.
- Comprobar el comportamiento de elementos `position: fixed` y `position: sticky`.
- Considerar las áreas seguras de los dispositivos mediante `env(safe-area-inset-*)`.
- Gestionar correctamente las unidades de viewport, especialmente `dvh` y sus alternativas.
- Evitar problemas de desplazamiento y altura causados por las barras del navegador.
- Verificar la carga y visualización de imágenes.
- Comprobar las animaciones y transiciones.
- Verificar que los enlaces de WhatsApp abran correctamente el destino.

No utilizar detección del navegador para aplicar soluciones innecesarias. Priorizar estándares web y detección de capacidades cuando corresponda.

## 9. Datos y reglas del negocio

Los datos actuales de los productos son correctos y deben conservarse.

El archivo `src/data_wine.js` es la fuente de información del catálogo.

Está prohibido modificar, inventar, eliminar o reemplazar información de los productos sin autorización expresa.

Preservar:

- Identificadores.
- Nombres de productos.
- Tipos de vino.
- Presentaciones.
- Contenido.
- Precios unitarios.
- Precios por caja.
- Cantidades por caja.
- Calificaciones.
- Direcciones de las fotografías.

Se permite reorganizar la forma en que los datos se muestran en pantalla, pero no alterar su contenido.

También deben conservarse las configuraciones actuales de contacto y las integraciones existentes.

Archivos importantes:

- `src/data_wine.js`: información de los productos.
- `src/url_whatsapp.js`: dirección de contacto por WhatsApp.
- `src/App.jsx`: configuración de rutas y estructura principal.

No reemplazar fotografías por imágenes inventadas o de productos diferentes.

No agregar características comerciales, descripciones, promociones, disponibilidad o testimonios que no estén respaldados por información existente.

9.1. Conservación del catálogo y proceso de adquisición

La información actual del catálogo debe conservarse íntegramente durante todo el rediseño.

Información que no debe modificarse

Está estrictamente prohibido cambiar, eliminar, inventar o reemplazar los siguientes elementos:

Fotografías originales de los productos.

Nombres de los vinos.

Tipos y variedades de vino.

Presentaciones y contenido.

Precios unitarios.

Precios por caja.

Cantidades por caja.

Calificaciones existentes.

Las fotografías deben seguir correspondiendo al producto original. Se permite mejorar su presentación visual mediante CSS, dimensiones, recortes controlados, fondos y efectos, pero no sustituirlas por fotografías de otros vinos ni por imágenes generadas por IA.

Los nombres y precios deben mostrarse exactamente como están definidos en los datos actuales.

Modalidad de adquisición: exclusivamente WhatsApp

Wine Store funciona como un catálogo digital. No es una plataforma de comercio electrónico con operaciones de compra en línea.

El proceso de adquisición es el siguiente:

El usuario visita la página y explora el catálogo.

Selecciona o identifica el producto que le interesa.

Consulta el precio y la presentación disponible.

Presiona el botón de contacto o consulta por WhatsApp.

Se abre WhatsApp con un mensaje preparado que identifica el producto de interés.

El usuario continúa la atención y coordinación directamente con el vendedor mediante WhatsApp.

Funcionalidades permitidas

Botones de consulta por WhatsApp en las tarjetas de productos.

Botones de contacto en las páginas de detalle.

Mensajes de WhatsApp preparados con el nombre y la presentación del producto.

Acceso flotante a WhatsApp.

Enlaces de contacto en las diferentes secciones de la página.

Llamadas a la acción como «Consultar por WhatsApp», «Solicitar información» o «Me interesa este producto».

Funcionalidades prohibidas

No implementar:

Carrito de compras.

Checkout o proceso de pago.

Pasarelas de pago.

Pagos con tarjetas, transferencias o billeteras digitales.

Registro de pedidos en la web.

Historial de compras.

Cuentas de usuario para comprar.

Confirmaciones de compra.

Cálculo de totales de pedidos.

Gestión de envíos o entregas desde la web.

No presentar botones que den a entender que el usuario puede finalizar una compra dentro de la página.

Regla principal

El objetivo de la web es presentar los vinos de manera atractiva, facilitar que los usuarios encuentren el producto que desean y convertir su interés en una conversación directa por WhatsApp.

WhatsApp es el único canal de atención y adquisición de productos.

## 10. Arquitectura y organización del código

Antes de realizar cambios:

1. Analizar la estructura actual del proyecto.
2. Identificar los componentes reutilizables.
3. Revisar las páginas existentes.
4. Identificar los estilos globales y particulares.
5. Revisar las dependencias disponibles.
6. Comprender cómo funciona actualmente el contacto por WhatsApp.
7. Identificar posibles problemas antes de modificar archivos.

Mantener una separación clara entre:

- Páginas.
- Componentes reutilizables.
- Estilos.
- Datos.
- Utilidades.
- Configuraciones.

No duplicar componentes o lógica innecesariamente.

Evitar modificar archivos que no estén relacionados con la tarea.

## 11. Accesibilidad

La interfaz debe ser accesible y fácil de utilizar.

Aplicar:

- HTML semántico.
- Etiquetas y nombres accesibles en controles.
- Contraste adecuado entre texto y fondo.
- Navegación mediante teclado.
- Indicadores visibles de foco.
- Textos alternativos para imágenes relevantes.
- Tamaños adecuados de los elementos interactivos.
- Estados claros para botones y enlaces.
- Respeto por las preferencias de movimiento del usuario.

No utilizar elementos visuales como sustituto de información importante.

## 12. Rendimiento

La web debe cargar rápidamente, especialmente en dispositivos móviles.

Priorizar:

- Optimización de imágenes.
- Lazy loading cuando corresponda.
- Evitar renderizados innecesarios.
- Evitar dependencias pesadas sin justificación.
- Cargar recursos externos de forma eficiente.
- Evitar animaciones costosas.
- Reservar espacio para imágenes y elementos que se carguen posteriormente.
- Mantener una experiencia fluida durante el desplazamiento.

No sacrificar rendimiento por efectos visuales.

## 13. Flujo de trabajo de la IA

Trabajar de forma progresiva y ordenada.

### Fase 1: Análisis

Antes de implementar:

- Inspeccionar el código existente.
- Comprender el funcionamiento de cada página.
- Identificar oportunidades de mejora.
- Detectar problemas responsive y de compatibilidad.
- Presentar una propuesta de trabajo.

No modificar archivos durante esta fase si el usuario únicamente ha solicitado análisis o planificación.

### Fase 2: Diseño y planificación

Definir:

- Dirección visual.
- Paleta de colores.
- Tipografías.
- Componentes que necesitan mejoras.
- Comportamiento responsive.
- Interacciones y animaciones.
- Criterios de aceptación.

Si existen decisiones importantes que no se pueden deducir del proyecto, consultar al usuario antes de asumirlas.

### Fase 3: Implementación

- Implementar cambios de manera incremental.
- Reutilizar componentes existentes cuando sea conveniente.
- Mantener intactos los datos del negocio.
- Evitar refactorizaciones innecesarias.
- No reemplazar funcionalidades existentes sin comprobar sus equivalentes.
- Mantener la coherencia visual entre páginas.

### Fase 4: Verificación

Después de implementar:

- Ejecutar el lint.
- Ejecutar la compilación de producción.
- Revisar errores de consola.
- Verificar las rutas.
- Verificar los enlaces de WhatsApp.
- Comprobar las interacciones.
- Revisar el diseño en diferentes resoluciones.
- Comprobar la accesibilidad.
- Revisar la compatibilidad con Safari.

No considerar terminada una tarea únicamente porque el código compila.

## 14. Comandos del proyecto

Instalación:

`npm install`

Desarrollo:

`npm run dev`

Lint:

`npm run lint`

Compilación:

`npm run build`

Vista previa:

`npm run preview`

Ejecutar las verificaciones correspondientes después de realizar cambios.

## 15. Criterios de aceptación

Una mejora se considera terminada cuando:

- Mantiene los datos originales de los productos.
- Conserva el funcionamiento de las rutas existentes.
- El diseño es visualmente coherente.
- La navegación es intuitiva.
- Las interacciones funcionan correctamente.
- Los enlaces de WhatsApp funcionan.
- La interfaz se adapta a móviles, tablets y escritorio.
- No presenta desbordamientos horizontales.
- Es compatible con Safari en iOS.
- Respeta las preferencias de accesibilidad.
- No presenta errores importantes en consola.
- El proyecto supera el lint y la compilación de producción.

## 16. Regla general

La prioridad es mejorar la experiencia del usuario sin comprometer la funcionalidad existente.

Antes de agregar algo nuevo, evaluar si realmente mejora la experiencia de compra y consulta.

No implementar cambios únicamente por hacer que la web parezca más compleja.

Cada decisión de diseño y desarrollo debe contribuir a una tienda virtual elegante, rápida, intuitiva, accesible y confiable.
