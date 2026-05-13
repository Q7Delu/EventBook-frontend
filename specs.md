Struttura Cartelle
src/
├── components/
│   ├── Navbar.tsx
│   ├── PageTitle.tsx
│   └── ConfirmDialog.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── users/
│   │   ├── UsersPage.tsx
│   │   ├── UserDetailPage.tsx
│   │   └── UserFormPage.tsx
│   ├── events/
│   │   ├── EventsPage.tsx
│   │   ├── EventDetailPage.tsx
│   │   └── EventFormPage.tsx
│   ├── categories/
│   │   ├── CategoriesPage.tsx
│   │   └── CategoryFormPage.tsx
│   └── bookings/
│       ├── BookingsPage.tsx
│       ├── BookingDetailPage.tsx
│       └── BookingFormPage.tsx
└── types/
    ├── User.ts
    ├── Event.ts
    ├── Category.ts
    └── Booking.ts



Pagine — Descrizione Dettagliata
Home /

Card con contatori: totale utenti, eventi, prenotazioni, categorie
Lista ultimi eventi in programma
Lista ultime prenotazioni

Users /users

Tabella con colonne: Nome, Cognome, Email, Età, Data creazione
Pulsanti per riga: Dettaglio, Modifica, Elimina
Modal di conferma prima dell'eliminazione
Pulsante "Nuovo Utente"

UserDetail /users/:id

Dati anagrafici dell'utente
Tabella delle prenotazioni associate all'utente

UserForm /users/new e /users/:id/edit

Form con campi: Nome, Cognome, Età, Email, Password, Note
In modalità modifica i campi sono precompilati

Events /events

Tabella con colonne: Titolo, Data, Luogo, Posti totali, Categorie
Pulsanti per riga: Dettaglio, Modifica, Elimina
Modal di conferma prima dell'eliminazione
Pulsante "Nuovo Evento"

EventDetail /events/:id

Dati completi dell'evento
Badge delle categorie associate
Tabella delle prenotazioni per quell'evento

EventForm /events/new e /events/:id/edit

Form con campi: Titolo, Descrizione, Data, Luogo, Posti, Note
Selezione multipla delle categorie (checkbox o select multipla)

Categories /categories

Tabella con colonne: Nome, Descrizione, Data creazione
Pulsanti per riga: Modifica, Elimina
Modal di conferma prima dell'eliminazione
Pulsante "Nuova Categoria"

Bookings /bookings

Tabella con colonne: Utente, Evento, Data prenotazione, Posti prenotati
Pulsanti per riga: Dettaglio, Modifica, Elimina
Modal di conferma prima dell'eliminazione
Pulsante "Nuova Prenotazione"

BookingForm /bookings/new e /bookings/:id/edit

Select per scegliere l'utente (caricato da /api/users)
Select per scegliere l'evento (caricato da /api/events)
Campo posti prenotati, data, note


    