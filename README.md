# CACA-ENERGÍA — API DE INTEGRACIÓN

API para integrar compras automáticas de energía TRON mediante depósitos detectados directamente en la blockchain.

## Información general

| Parámetro | Valor |
|---|---|
| **Base URL** | `https://carover0.xyz/api/tron/caca` |
| **Autenticación** | API Key |
| **Header obligatorio** | `X-API-Key` |
| **Duración de delegación** | 15 minutos |
| **Red** | TRON |

Todas las peticiones deben incluir el siguiente header:

```http
X-API-Key: <tu_api_key>
```

**Importante:** la API Key debe enviarse siempre en el header `X-API-Key`. Nunca debe incluirse en el body ni en la URL.

---

## 1. STOCK

Permite consultar los paquetes disponibles, sus precios y el stock actual de energía.

**Endpoint**

```http
POST /integrator.php?action=stock
```

**Body:** no requiere body.

### Respuesta

```json
{
  "ok": true,
  "duration_key": "15min",
  "duration_minutes": 15,
  "deposit_address": "TW5qSKi495QJRQWz8UBNWdgLkUQgiHd3KD",
  "packages": [
    {
      "tier": 65000,
      "energy": 65000,
      "price_trx": 3,
      "available": true
    },
    {
      "tier": 131000,
      "energy": 131000,
      "price_trx": 6,
      "available": true
    }
  ],
  "available_total": 2661857
}
```

### Descripción de campos

| Campo | Descripción |
|---|---|
| `ok` | Indica si la consulta fue exitosa. |
| `duration_key` | Identificador de la duración del servicio. |
| `duration_minutes` | Duración de la delegación en minutos. |
| `deposit_address` | Dirección TRON donde debe enviarse el pago. |
| `packages` | Lista de paquetes disponibles. |
| `tier` | Unidades de energía que recibe el usuario. |
| `energy` | Cantidad de energía del paquete. |
| `price_trx` | Importe exacto que debe enviarse en TRX. |
| `available` | Indica si existe stock suficiente para ese paquete. |
| `available_total` | Stock total disponible para la duración indicada. |

---

## 2. COMPRA AUTOMÁTICA

El sistema procesa las compras automáticamente mediante la detección de depósitos en la blockchain de TRON.

**No es necesario enviar una petición adicional para iniciar la compra.**

### Procedimiento

1. Consultar los paquetes disponibles mediante `action=stock`.
2. Seleccionar el paquete deseado.
3. Enviar el importe exacto en TRX a la dirección `deposit_address`.
4. Realizar el pago desde la wallet que recibirá la energía.
5. El sistema detectará automáticamente el depósito.
6. Una vez confirmada la transacción en la blockchain, se procesará la delegación de energía.

### Paquetes disponibles

| Paquete | Energía | Precio |
|---|---:|---:|
| 65K | 65.000 | 3 TRX |
| 131K | 131.000 | 6 TRX |

### Reglas de compra

- El importe debe coincidir con uno de los paquetes publicados por `action=stock`.
- Los pagos inferiores al importe mínimo correspondiente se ignoran.
- Los pagos superiores se redondean al paquete correspondiente.
- No es necesario notificar el pago.
- No es necesario enviar el TXID.
- El sistema identifica automáticamente la wallet de origen del depósito.

### Modelo comercial

Los precios publicados en `price_trx` son los precios de venta definidos por el operador del servicio.

El sistema únicamente necesita identificar un depósito que coincida con alguno de los paquetes publicados.

El margen entre el precio de venta y el costo operativo es una decisión exclusiva del operador y no se expone mediante la API.

---

## 3. ESTADO DE LAS ÓRDENES (OPCIONAL)

Permite consultar el estado de las órdenes mediante un TXID o una dirección de wallet.

### Consulta por TXID

```http
GET /integrator.php?action=estado&txid=<txid>
```

### Consulta por wallet

```http
GET /integrator.php?action=estado&wallet=<T...>
```

### Respuesta

```json
{
  "ok": true,
  "orders": [
    {
      "id": "ord_...",
      "wallet": "T...",
      "tier": 65000,
      "txid": "...",
      "status": "completed",
      "delegation_tx": "...",
      "created_at": 1797677867,
      "updated_at": 1797677881
    }
  ]
}
```

### Descripción de campos

| Campo | Descripción |
|---|---|
| `id` | Identificador único de la orden. |
| `wallet` | Wallet que realizó el depósito y recibe la energía. |
| `tier` | Paquete de energía adquirido. |
| `txid` | TXID del pago recibido. |
| `status` | Estado actual de la orden. |
| `delegation_tx` | TXID de la transacción de delegación. |
| `created_at` | Fecha de creación (Unix timestamp). |
| `updated_at` | Fecha de última actualización (Unix timestamp). |

### Estados posibles

| Estado | Descripción |
|---|---|
| `pending_payment` | Orden pendiente de pago. |
| `pagado` | Pago detectado y registrado. |
| `completed` | Delegación completada correctamente. |
| `pago_fallido` | Error durante el procesamiento del pago. |
| `api_fallida` | Fallo durante la ejecución de la API. |
| `api_invalida` | Error de validación de la API. |

---

## 4. CONSIDERACIONES IMPORTANTES

### Seguridad

- Todas las peticiones deben incluir una API Key válida.
- La API Key debe enviarse exclusivamente mediante el header `X-API-Key`.
- Nunca publiques tu API Key en repositorios, código frontend o URLs.
- No compartas tus credenciales con terceros.

### Wallet de origen

La energía se delega a la wallet que realiza el depósito.

**Atención:** si el pago se envía desde una cuenta de exchange, la energía se delegará a la dirección del exchange, no necesariamente a la wallet personal del usuario.

Para garantizar que la energía llegue al destino correcto, el pago debe realizarse desde la wallet que desea recibir la delegación.

### Procesamiento

- El sistema escanea la blockchain cada 15 segundos.
- La detección del depósito es automática.
- La transacción debe confirmarse en la blockchain.
- La delegación puede tardar unos segundos adicionales en reflejarse.

### Duración

La duración de cada delegación es de **15 minutos**.

---

## 5. RESUMEN DE INTEGRACIÓN

| Característica | Detalle |
|---|---|
| Consulta de stock | `POST action=stock` |
| Compra | Depósito automático en TRX |
| Consulta de estado | `GET action=estado` |
| Notificación de pago | No requerida |
| Envío de TXID | No requerido para comprar |
| Identificación del comprador | Wallet de origen |
| Tiempo de escaneo | 15 segundos |
| Duración de energía | 15 minutos |
| Paquetes | 65K / 131K |
| Precios | 3 / 6 TRX |

**CACA-ENERGÍA**

Infraestructura y herramientas para operar con energía TRON.
