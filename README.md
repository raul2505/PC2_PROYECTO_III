# Mi Minimarket

Prototipo local de un minimarket peruano para consultar fiados, pendientes de Yape y pagos registrados. La fase 1 incluye Inicio, Clientes, Movimientos e Historial con cinco clientes ficticios. Puedes registrar clientes y movimientos. Los datos nuevos se guardan en el navegador y se suman a los datos iniciales de demostración. Usa datos ficticios durante esta prueba. Las pestañas del mismo navegador comparten el registro. Un navegador diferente tiene su propio registro.

## Ejecutar en Windows

Requiere Node.js 24 y npm.

```powershell
npm.cmd ci
npm.cmd run dev
```

Abre http://localhost:3000. La navegación está abajo en móvil y a la izquierda en escritorio. Desde Clientes se puede consultar el historial individual. Desde Movimientos se puede abrir el historial filtrado por tipo.

## Verificar

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
```

## Siguiente fase con Supabase

1. Crea un proyecto independiente para Mi Minimarket. Usa una instancia de desarrollo para validar las migraciones.
2. Prepara las migraciones para perfiles, clientes, movimientos y la vista de saldos. Usa NUMERIC para dinero, claves de idempotencia, RLS y una operación transaccional para registrar pagos y anulaciones.
3. Deshabilita el registro público. Crea usuarios de prueba desde administración y valida los roles de administrador y operador.
4. Copia `.env.example` a `.env.local` y completa la URL y la clave publicable cuando se integre el cliente de Supabase. Usa cookies de sesión y comprueba permisos en el servidor y en PostgreSQL.
5. Conecta los formularios ya disponibles a operaciones autorizadas en Supabase. Añade CSV administrativo, reportes y Click to Chat según las siguientes fases. n8n y la publicación se configurarán después.
