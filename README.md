# Assignment 1 - Contacts API

**Student:** Arman Mukashev, group SE-2530, last digit of ID: 8, variant 8 (Contacts)

## Run
```
npm install
npm start      # http://localhost:3000
npm run dev    # restart on changes
```

## Endpoints
| Method | Path | Example |
|---|---|---|
| GET | / | `curl http://localhost:3000/` |
| GET | /api/contacts | `curl "http://localhost:3000/api/contacts?group=work"` |
| GET | /api/contacts/:id | `curl http://localhost:3000/api/contacts/ID` |
| POST | /api/contacts | `curl -X POST http://localhost:3000/api/contacts -H "Content-Type: application/json" -d '{"name":"Test","email":"test@mail.kz"}'` |
| PUT | /api/contacts/:id | `curl -X PUT http://localhost:3000/api/contacts/ID -H "Content-Type: application/json" -d '{"name":"New","email":"new@mail.kz"}'` |
| PATCH | /api/contacts/:id | `curl -X PATCH http://localhost:3000/api/contacts/ID -H "Content-Type: application/json" -d '{"group":"family"}'` |
| DELETE | /api/contacts/:id | `curl -X DELETE http://localhost:3000/api/contacts/ID` |

## AI usage
Claude (Anthropic) was used to plan the commits and explain the code.
