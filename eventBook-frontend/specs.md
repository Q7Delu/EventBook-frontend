
## Rotte 

| Path | Componente | Descrizione |
|---|---|---|
| `/` | `Home` | Dashboard con statistiche generali |
| `/users` | `UsersPage` | Lista tutti gli utenti |
| `/users/:id` | `UserDetail` | Dettaglio utente + prenotazioni associate |
| `/users/new` | `UserForm` | Form creazione utente |
| `/users/:id/edit` | `UserForm` | Form modifica utente |
| `/events` | `EventsPage` | Lista tutti gli eventi |
| `/events/:id` | `EventDetail` | Dettaglio evento + categorie + prenotazioni |
| `/events/new` | `EventForm` | Form creazione evento (con selezione categorie) |
| `/events/:id/edit` | `EventForm` | Form modifica evento |
| `/categories` | `CategoriesPage` | Lista categorie |
| `/categories/new` | `CategoryForm` | Form creazione categoria |
| `/categories/:id/edit` | `CategoryForm` | Form modifica categoria |
| `/bookings` | `BookingsPage` | Lista tutte le prenotazioni |
| `/bookings/:id` | `BookingDetail` | Dettaglio prenotazione |
| `/bookings/new` | `BookingForm` | Form nuova prenotazione (select User + Event) |
| `/bookings/:id/edit` | `BookingForm` | Form modifica prenotazione |

---

## Pagine — Descrizione Dettagliata

### Home `/`
- Card con contatori: totale utenti, eventi, prenotazioni, categorie
- Lista ultimi eventi in programma
- Lista ultime prenotazioni

### Users `/users`
- Tabella con colonne: Nome, Cognome, Email, Età, Data creazione
- Pulsanti per ogni riga: Dettaglio, Modifica, Elimina
- Pulsante "Nuovo Utente"
- Ricerca/filtro per nome o email

### Events `/events`
- Tabella con colonne: Titolo, Data, Luogo, Posti totali, Categorie
- Pulsanti per ogni riga: Dettaglio, Modifica, Elimina
- Pulsante "Nuovo Evento"
- Filtro per categoria e per data

### Categories `/categories`
- Tabella con colonne: Nome, Descrizione, N° eventi associati
- Pulsanti per ogni riga: Modifica, Elimina
- Pulsante "Nuova Categoria"

### Bookings `/bookings`
- Tabella con colonne: Utente, Evento, Data prenotazione, Posti prenotati
- Pulsanti per ogni riga: Dettaglio, Modifica, Elimina
- Pulsante "Nuova Prenotazione"
- Filtro per utente o evento

---

## Relazioni gestite nel Frontend

| Relazione | Come viene gestita |
|---|---|
| User → Bookings | In `UserDetail` si mostrano le prenotazioni dell'utente |
| Event → Bookings | In `EventDetail` si mostrano le prenotazioni per quell'evento |
| Event ↔ Category (ManyToMany) | In `EventForm` si selezionano le categorie con MultiSelect |
| Booking → User + Event | In `BookingForm` si scelgono utente ed evento tramite Select |

---

## API Base URL