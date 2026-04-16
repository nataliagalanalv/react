# Documentación de Arquitectura de Tipos: DataTable Genérica

## Introducción

Este documento detalla la arquitectura de tipado estricto implementada en el componente DataTable. El objetivo principal ha sido eliminar los errores comunes de ejecución (runtime) mediante el uso avanzado de TypeScript, garantizando la integridad de los datos desde la compilación y el cumplimiento de estándares de calidad (ESLint).

## 1. Genéricos (Generics)

**Implementación:** Se utilizó `<T>` para definir el modelo de datos de la tabla.

- **En JavaScript:** Manejaríamos objetos genéricos. El riesgo es acceder a propiedades inexistentes, lo que resultaría en undefined renderizados en la UI.

- **Ventaja en TypeScript:** Permite que la tabla sea reutilizable para cualquier entidad manteniendo el autocompletado y validando que las llaves proporcionadas en columns existen realmente en el objeto `T`.

## 2. Unión Discriminada

**Implementación:** Se definieron `BaseColumn` y `EditableColumn` dentro de una unión distributiva.

Se implementó una propiedad parse obligatoria para columnas editables. Esto actúa como un "puente de tipos" que transforma el `string` del DOM al tipo real de la propiedad en `T`. Si la columna es de tipo number, el desarrollador debe proveer la lógica de conversión, evitando la corrupción del estado.

## 3. Ajuste a ESLint (Zero-Any Policy)

Para cumplir con la regla no-explicit-any, se realizaron los siguientes ajustes técnicos:

- **Narrowing de Funciones:** En el renderizado de celdas, se evitó el uso de any mediante el casting a Function o tipos genéricos capturados, asegurando que el motor de la tabla sea flexible pero el contrato externo sea estricto.

- **Unknown over Any:** En la lógica de actualización (handleFieldChange), se utilizó el tipo unknown como paso intermedio para el casting de tipos. Esto indica a ESLint que la conversión es intencional y controlada, no un descuido.

- **Tipos Mapeados Distributivos:** Se utilizó la sintaxis {[K in keyof T]: Column<T, K>}[keyof T] para obligar a TypeScript a "recordar" la relación entre la llave y su valor, eliminando la necesidad de castings manuales en el archivo `App.tsx`.

## 4. Prevención de Errores Runtime vs JS Estándar

| Escenario | Error en JavaScript (Runtime) | Solución en este Proyecto (Compile-time) |
| :--- | :--- | :--- |
| **Llave incorrecta** | La celda queda vacía o muestra "—" sin aviso. | Error de compilación: `key` no pertenece a `T`. |
| **Tipo de dato inválido** | Intentar sumar un string "10" a un número 5. | El contrato de `parse` asegura que el valor sea `number`. |
| **PArsing Olvidado** | El sistema asume que todo es texto. | TS obliga a definir `parse` si la columna es editable. |

## Conclusión

La arquitectura actual transforma errores que normalmente el usuario final encontraría en el navegador en errores que el desarrollador soluciona en su editor. La integración con ESLint garantiza que el código no solo sea funcional, sino que siga las mejores prácticas para evitar deudas técnicas y comportamientos impredecibles.