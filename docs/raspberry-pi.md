# Ghost Museum en Raspberry Pi

Esta instalacion esta pensada para una Raspberry Pi en la red local como primera casa publica del museo.

## Direccion prevista

- URL directa simple: `http://192.168.1.251:3100`
- URL con `nginx`: `http://192.168.1.251`

## Estructura recomendada en la Pi

- Codigo: `/home/rotorhome/GHOSTMUSEUM`
- Servicio `systemd`: `ghostmuseum.service`
- Proxy opcional `nginx` hacia `127.0.0.1:3100`

## Instalacion manual

```bash
sudo apt update
sudo apt install -y nodejs npm nginx
mkdir -p /home/rotorhome/GHOSTMUSEUM
```

Copiar este repositorio a esa ruta y luego:

```bash
cd /home/rotorhome/GHOSTMUSEUM
npm install
npm run build
sudo cp deploy/ghostmuseum.service /etc/systemd/system/ghostmuseum.service
sudo systemctl daemon-reload
sudo systemctl enable --now ghostmuseum.service
```

## Proxy opcional con nginx

```bash
sudo cp deploy/nginx-ghostmuseum.conf /etc/nginx/sites-available/ghostmuseum
sudo ln -s /etc/nginx/sites-available/ghostmuseum /etc/nginx/sites-enabled/ghostmuseum
sudo nginx -t
sudo systemctl reload nginx
```

## Comprobaciones

```bash
systemctl status ghostmuseum.service
curl -I http://127.0.0.1:3100
curl -I http://192.168.1.251
```

## Nota importante

En esta sesion la Raspberry responde en `192.168.1.251`, pero el acceso SSH con la clave local actual falla. Antes de desplegar hay que restaurar la clave autorizada del usuario `rotorhome` o usar el metodo correcto de entrada que tengas guardado en la Pi.
