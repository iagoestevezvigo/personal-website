# Despliegue del portfolio en el servidor Ubuntu

La web pública es <https://iagoestevez.deangueira.com>. Es una exportación estática servida por Nginx; el proceso PM2 `gestion-deportiva` corresponde a otro servicio.

## Publicar una versión

Desde `/root/proyectos/personal-website`, selecciona la rama que quieres publicar y conserva primero cualquier cambio local. La rama con Mariela ERP y Pampa Alerta es `feat/add-mariela-and-pampa-projects` hasta que se integre en `master`.

```bash
source /root/.nvm/nvm.sh
nvm use 22
git pull --ff-only
bash scripts/deploy-static-server.sh
```

El script instala las dependencias del lockfile, compila con el dominio público como `NEXT_PUBLIC_SITE_URL`, ejecuta las pruebas y verifica las rutas de los seis proyectos en ambos idiomas. Requiere un árbol de trabajo limpio y permisos de administración para publicar la exportación y recargar Nginx.

## Releases y copias

- Exportación activa: `/var/www/personal-website/current`, un enlace simbólico a una release.
- Releases: `/var/www/personal-website/releases/<fecha-UTC>-<commit>`.
- Copias de seguridad: `/root/backups/personal-website/<fecha-UTC>-<commit>`.
- Configuraciones del portfolio: `/etc/nginx/sites-available/iagoestevez` y el bloque correspondiente de `/etc/nginx/sites-available/deangueira-services`.

En la primera ejecución se conserva `/var/www/iagoestevez` y se actualizan únicamente las dos directivas `root` del portfolio para utilizar la nueva ubicación. El script guarda las configuraciones anteriores, valida Nginx y hace una recarga gradual. Las publicaciones posteriores cambian el enlace a la release mediante una operación atómica. No se reinician los procesos PM2 ni los contenedores de las demás aplicaciones.

La comprobación espera a que HTTPS devuelva el identificador de la release actual en `/_deployment.json`, porque una recarga de Nginx puede responder brevemente desde los workers anteriores. Después comprueba la portada y las páginas nuevas en ambos idiomas.

Si una comprobación falla después de activar la release, el script restaura la configuración y el enlace anteriores y vuelve a recargar Nginx. Las releases y las copias anteriores se conservan; no hay borrado automático.

## Cambio local de tuFoot

El enlace `https://tufoot.deangueira.com` observado en la copia del servidor se ha incorporado al código de la rama. La copia del cambio local y su stash se conservan antes de actualizar la rama del servidor.
