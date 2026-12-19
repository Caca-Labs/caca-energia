CACA-ENERGÍA — API DE INTEGRACIÓN

Base URL: https://carover0.xyz/api/tron/caca
Header obligatorio en todas las peticiones: X-API-Key: <tu_api_key>

La API key va siempre en el header X-API-Key, nunca en el body ni en la URL.

1) STOCK

POST /integrator.php?action=stock
Sin body.

Devuelve JSON con los paquetes disponibles y el stock actual:

{
  "ok": true,
  "duration_key": "15min",
  "duration_minutes": 15,
  "deposit_address": "TW5qSKi495QJRQWz8UBNWdgLkUQgiHd3KD",
  "packages": [
    { "tier": 65000, "energy": 65000, "price_trx": 3, "available": true },
    { "tier": 131000, "energy": 131000, "price_trx": 6, "available": true }
  ],
  "available_total": 2661857
}

Campos:
- tier: unidades de energía que recibe el usuario.
- price_trx: monto exacto en TRX que debe enviar el usuario.
- available: si hay stock suficiente para ese paquete.
- deposit_address: dirección a la que se envía el pago.
- available_total: stock total disponible para la duración de 15 minutos.

2) COMPRA

El usuario envía el monto exacto en TRX (price_trx) a deposit_address, desde la wallet que desea que reciba la energía.

Paquete 65K -> 3 TRX
Paquete 131K -> 6 TRX

No es necesario notificar el pago ni enviar el txid. El sistema detecta el depósito automáticamente, confirma la transacción en la blockchain y delega la energía a la wallet que envió el pago.

El precio en TRX (3 o 6) es el precio de venta definido por el operador del servicio. El sistema solo necesita que el depósito coincida con uno de los paquetes publicados en action=stock. El margen entre el precio de venta y el costo operativo es decisión del operador y no se expone en la API.

3) ESTADO (OPCIONAL)

GET /integrator.php?action=estado&txid=<txid>
o
GET /integrator.php?action=estado&wallet=<T...>

Devuelve el estado de las órdenes asociadas:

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

Estados posibles: pending_payment, pagado, completed, pago_fallido, api_fallida, api_invalida.

NOTAS

- La API key va siempre en el header X-API-Key, nunca en el body ni en la URL.
- El monto debe ser exacto (3 o 6 TRX). Montos inferiores se ignoran; montos superiores se redondean al paquete correspondiente.
- La energía se delega a la wallet que envía el pago. Si el pago se envía desde un exchange, la energía se delega al exchange.
- El servicio escanea la cadena cada 15 segundos. La delegación puede tardar unos segundos adicionales en reflejarse.
- La duración de la delegación es de 15 minutos.




<!--
**caca-energia/caca-energia** is a ✨ _special_ ✨ repository because its `README.md` (this file) appears on your GitHub profile.

Here are some ideas to get you started:

- 🔭 I’m currently working on ...
- 🌱 I’m currently learning ...
- 👯 I’m looking to collaborate on ...
- 🤔 I’m looking for help with ...
- 💬 Ask me about ...
- 📫 How to reach me: ...
- 😄 Pronouns: ...
- ⚡ Fun fact: ...
-->
