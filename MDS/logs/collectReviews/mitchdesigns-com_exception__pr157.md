# mitchdesigns-com/exception #157 — feat(mobile-app): Add payment callback API endpoint for mobile app payments

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/exception/pull/157
- **اتعمل:** 2025-12-30T10:56:38Z · **آخر تحديث:** 2025-12-30T11:47:23Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** yossef-ashraf-MD

---

## كومنتات المحادثة

### yossef-ashraf-MD · 2025-12-30T10:57:00Z
@nadermohamed1998 

```

curl -X POST https://yoursite.com/wp-json/api/v2/payment/callback \
  -H "Content-Type: application/json" \
  -d '{
    "order_id": "RESERVATION_123_241230120000",
    "result": "SUCCESS",
    "amount": 250.00,
    "currency": "EGP",
    "response": {
        "gatewayCode": "APPROVED",
        "acquirerCode": "00",
        "acquirerMessage": "Approved"
    },
    "sourceOfFunds": {
        "provided": {
            "card": {
                "brand": "MASTERCARD",
                "number": "511111xxxxxx1118",
                "expiry": {
                    "month": "1",
                    "year": "39"
                },
                "fundingMethod": "DEBIT"
            }
        },
        "type": "CARD"
    },
    "transaction": [{
        "transaction": {
            "id": "TRX_123_241230120000",
            "authorizationCode": "155188"
        },
        "response": {
            "gatewayCode": "APPROVED",
            "acquirerCode": "00"
        }
    }]
}'

```

### yossef-ashraf-MD · 2025-12-30T11:43:53Z
<img width="1011" height="988" alt="image" src="https://github.com/user-attachments/assets/d137f3aa-f8ff-4a5a-975a-dd1f5cb75fae" />
