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



Tipi TypeScript (src/types/)
User.ts
tsexport interface User {
  id: number;
  name: string;
  surname: string;
  age: number;
  email: string;
  password: string;
  created_at: string;
  updated_at: string;
  notes: string;
}
Event.ts
tsimport type { Category } from "./Category";

export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  place: string;
  num_seats: number;
  created_at: string;
  updated_at: string;
  notes: string;
  categories: Category[];
}
Category.ts
tsexport interface Category {
  id: number;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
  notes: string;
}
Booking.ts
tsexport interface Booking {
  id: number;
  num_booked_seats: number;
  date: string;
  user_id: number;
  event_id: number;
  created_at: string;
  updated_at: string;
  notes: string;
}

Rotte (React Router)
Path                                    Componente                                  Descrizione
/                                       HomePage                                    Dashboard con contatori per ogni entità
/users                                  UsersPage                                   Lista tutti gli utenti
/users/:id                              UserDetailPage                              Dettaglio utente + prenotazioni associate
/users/new                              UserFormPage                                Form creazione utente
/users/:id/edit                         UserFormPage                                Form modifica utente
/events                                 EventsPage                                  Lista tutti gli eventi
/events/:id                             EventDetailPage                             Dettaglio evento + categorie + prenotazioni
/events/new                             EventFormPage                               Form creazione evento
/events/:id/edit                        EventFormPage                               Form modifica evento
/categories                             CategoriesPage                              Lista categorie
/categories/new                         CategoryFormPage                            Form creazione categoria
/categories/:id/edit                    CategoryFormPage                            Form modifica categoria
/bookings                               BookingsPage                                Lista tutte le prenotazioni
/bookings/:id                           BookingDetailPage                           Dettaglio prenotazione
/bookings/new                           BookingFormPage                             Form nuova prenotazione
/bookings/:id/edit                      BookingFormPage                             Form modifica prenotazione

Pagine — Descrizione Dettagliata
Home /

Card cliccabili con contatori: totale utenti, eventi, prenotazioni, categorie
Ogni card naviga alla sezione corrispondente

Users /users

Tabella con colonne: Nome, Cognome, Email, Età
Pulsanti per riga: Dettaglio, Modifica, Elimina
Modal di conferma prima dell'eliminazione
Pulsante "Nuovo Utente"

UserDetail /users/:id

Dati anagrafici dell'utente
Tabella delle prenotazioni associate all'utente

UserForm /users/new e /users/:id/edit

Form con campi: Nome, Cognome, Età, Email, Password, Note

Events /events

Tabella con colonne: Titolo, Data, Luogo, Posti totali, Categorie
Categorie mostrate come badge
Pulsanti per riga: Dettaglio, Modifica, Elimina
conferma prima dell'eliminazione
Pulsante "Nuovo Evento"

EventDetail /events/:id

Dati completi dell'evento
Badge delle categorie associate
Tabella delle prenotazioni per quell'evento

EventForm /events/new e /events/:id/edit

Form con campi: Titolo, Descrizione, Data, Luogo, Posti, Note
Selezione categorie tramite checkbox

Categories /categories

Tabella con colonne: Nome, Descrizione, Note
Pulsanti per riga: Modifica, Elimina
conferma prima dell'eliminazione
Pulsante "Nuova Categoria"

Bookings /bookings

Tabella con colonne: User ID, Event ID, Posti prenotati, Data
Pulsanti per riga: Dettaglio, Modifica, Elimina
conferma prima dell'eliminazione
Pulsante "Nuova Prenotazione"

BookingDetail /bookings/:id

Dati completi della prenotazione
Pulsanti: Modifica, Torna alla lista

BookingForm /bookings/new e /bookings/:id/edit

Select per scegliere l'utente (caricato da /users)
Select per scegliere l'evento (caricato da /events)
Campi: posti prenotati, data, note


Relazioni gestite nel Frontend
Relazione                               Come viene gestita
User → Bookings                         In UserDetailPage si mostrano le prenotazioni dell'utente
Event → Bookings                        In EventDetailPage si mostrano le prenotazioni per quell'evento
Event ↔ Category (ManyToMany)           In EventFormPage si selezionano le categorie con checkbox
Booking → User + Event                  In BookingFormPage si scelgono utente ed evento tramite select