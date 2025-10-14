# NEWS AERO - API Documentation

Cette documentation décrit l'API mock utilisée dans l'application et la structure attendue pour l'API backend réelle.

## 📡 Architecture API

### Base URL

```
Development: http://localhost:3000/api
Production: https://api.newsaero.com/api
```

### Headers

```http
Content-Type: application/json
Authorization: Bearer {token}
Accept-Language: fr | en
```

## 🔐 Authentification

### POST /auth/login

Connexion utilisateur

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "1",
      "firstName": "Jean",
      "lastName": "Kouassi",
      "email": "user@example.com",
      "country": "Côte d'Ivoire",
      "avatar": "https://...",
      "subscription": {
        "type": "premium",
        "expiresAt": "2025-12-31T23:59:59Z"
      }
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### POST /auth/signup

Création de compte

**Request:**
```json
{
  "firstName": "Jean",
  "lastName": "Kouassi",
  "email": "user@example.com",
  "password": "password123",
  "country": "Côte d'Ivoire",
  "phone": "+225 07 00 00 00"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": { /* ... */ },
    "token": "..."
  }
}
```

### POST /auth/guest

Connexion en mode visiteur

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "guest_uuid",
      "firstName": "Visiteur",
      "isGuest": true
    },
    "token": "..."
  }
}
```

### POST /auth/logout

Déconnexion

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

## 📰 Articles

### GET /articles

Liste des articles avec filtres optionnels

**Query Parameters:**
- `category` (string): airlines, airports, bizjets, institutions, formations, accords
- `region` (string): central, west, east, south, north, all
- `country` (string): Nom du pays
- `limit` (number): Nombre d'articles (défaut: 10)
- `offset` (number): Pagination (défaut: 0)
- `sortBy` (string): popularity, date (défaut: date)

**Example:**
```
GET /articles?category=airlines&region=west&limit=20
```

**Response:**
```json
{
  "success": true,
  "data": {
    "articles": [
      {
        "id": "1",
        "title": "Air Côte d'Ivoire reçoit son quatrième Airbus A320neo",
        "summary": "La compagnie nationale ivoirienne...",
        "content": "Air Côte d'Ivoire continue...",
        "images": [
          "https://cdn.newsaero.com/articles/1/main.jpg"
        ],
        "tags": ["Air Côte d'Ivoire", "Airbus", "A320neo"],
        "category": "airlines",
        "region": "west",
        "country": "Côte d'Ivoire",
        "publishedAt": "2025-10-14T10:30:00Z",
        "author": {
          "id": "author1",
          "name": "Kouadio Mensah",
          "avatar": "https://..."
        },
        "popularityScore": 95,
        "readTime": 5
      }
    ],
    "pagination": {
      "total": 150,
      "limit": 20,
      "offset": 0,
      "hasMore": true
    }
  }
}
```

### GET /articles/:id

Détail d'un article

**Response:**
```json
{
  "success": true,
  "data": {
    "article": {
      "id": "1",
      "title": "...",
      "summary": "...",
      "content": "...",
      "images": [],
      "tags": [],
      "category": "airlines",
      "region": "west",
      "country": "Côte d'Ivoire",
      "publishedAt": "2025-10-14T10:30:00Z",
      "author": {
        "id": "author1",
        "name": "Kouadio Mensah",
        "avatar": "https://..."
      },
      "popularityScore": 95,
      "readTime": 5,
      "relatedArticles": [
        {
          "id": "2",
          "title": "...",
          "summary": "...",
          "image": "..."
        }
      ]
    }
  }
}
```

### GET /articles/popular

Articles populaires

**Query Parameters:**
- `limit` (number): Nombre d'articles (défaut: 5)

**Response:**
```json
{
  "success": true,
  "data": {
    "articles": [ /* ... */ ]
  }
}
```

### GET /articles/recent

Articles récents

**Query Parameters:**
- `limit` (number): Nombre d'articles (défaut: 10)

**Response:**
```json
{
  "success": true,
  "data": {
    "articles": [ /* ... */ ]
  }
}
```

### GET /articles/search

Recherche d'articles

**Query Parameters:**
- `q` (string): Terme de recherche
- `limit` (number): Nombre de résultats (défaut: 20)

**Response:**
```json
{
  "success": true,
  "data": {
    "articles": [ /* ... */ ],
    "total": 42
  }
}
```

## 💾 Articles Sauvegardés

### POST /user/articles/save

Sauvegarder un article

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "articleId": "1"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Article saved"
}
```

### DELETE /user/articles/save/:articleId

Retirer un article sauvegardé

**Response:**
```json
{
  "success": true,
  "message": "Article removed from saved"
}
```

### GET /user/articles/saved

Liste des articles sauvegardés

**Response:**
```json
{
  "success": true,
  "data": {
    "articles": [ /* ... */ ]
  }
}
```

### POST /user/articles/read

Marquer un article comme lu

**Request:**
```json
{
  "articleId": "1"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Article marked as read"
}
```

### GET /user/articles/history

Historique de lecture

**Response:**
```json
{
  "success": true,
  "data": {
    "articles": [ /* ... */ ]
  }
}
```

## 📚 Magazines

### GET /magazines

Liste des magazines

**Response:**
```json
{
  "success": true,
  "data": {
    "magazines": [
      {
        "id": "1",
        "title": "NEWS AERO Magazine - Octobre 2025",
        "description": "Dossier spécial : L'aviation africaine...",
        "issueDate": "2025-10-01",
        "coverImage": "https://cdn.newsaero.com/magazines/oct2025.jpg",
        "pdfUrl": "https://cdn.newsaero.com/magazines/oct2025.pdf",
        "pages": 64,
        "price": 0,
        "isPremium": false
      }
    ]
  }
}
```

### GET /magazines/:id

Détail d'un magazine

**Response:**
```json
{
  "success": true,
  "data": {
    "magazine": {
      "id": "1",
      "title": "...",
      "description": "...",
      "issueDate": "2025-10-01",
      "coverImage": "...",
      "pdfUrl": "...",
      "pages": 64,
      "tableOfContents": [
        {
          "page": 1,
          "title": "Éditorial",
          "author": "..."
        }
      ],
      "articles": [
        {
          "id": "article1",
          "title": "...",
          "page": 5
        }
      ]
    }
  }
}
```

## ⚙️ Préférences

### GET /user/preferences

Récupérer les préférences

**Response:**
```json
{
  "success": true,
  "data": {
    "preferences": {
      "categories": ["airlines", "airports"],
      "regions": ["west", "central"],
      "language": "fr",
      "notifications": true
    }
  }
}
```

### PUT /user/preferences

Mettre à jour les préférences

**Request:**
```json
{
  "categories": ["airlines", "airports", "bizjets"],
  "regions": ["west", "central", "east"],
  "language": "en",
  "notifications": false
}
```

**Response:**
```json
{
  "success": true,
  "message": "Preferences updated"
}
```

## 📊 Catégories et Régions

### GET /categories

Liste des catégories

**Response:**
```json
{
  "success": true,
  "data": {
    "categories": [
      {
        "id": "airlines",
        "name": "Airlines",
        "icon": "✈️",
        "color": "#0057B8",
        "articleCount": 150
      }
    ]
  }
}
```

### GET /regions

Liste des régions

**Response:**
```json
{
  "success": true,
  "data": {
    "regions": [
      {
        "id": "west",
        "name": "Afrique de l'Ouest",
        "countries": [
          "Côte d'Ivoire",
          "Sénégal",
          "Nigeria"
        ],
        "articleCount": 85
      }
    ]
  }
}
```

## 🔔 Notifications

### GET /user/notifications

Liste des notifications

**Response:**
```json
{
  "success": true,
  "data": {
    "notifications": [
      {
        "id": "notif1",
        "type": "new_article",
        "title": "Nouvel article dans Airlines",
        "body": "Air Côte d'Ivoire reçoit...",
        "articleId": "1",
        "read": false,
        "createdAt": "2025-10-14T10:30:00Z"
      }
    ],
    "unreadCount": 5
  }
}
```

### PUT /user/notifications/:id/read

Marquer une notification comme lue

**Response:**
```json
{
  "success": true,
  "message": "Notification marked as read"
}
```

## ⚠️ Gestion des Erreurs

### Format des Erreurs

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is required",
    "details": {
      "field": "email",
      "rule": "required"
    }
  }
}
```

### Codes d'Erreur

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `VALIDATION_ERROR` | 400 | Erreur de validation des données |
| `UNAUTHORIZED` | 401 | Token invalide ou expiré |
| `FORBIDDEN` | 403 | Accès interdit (contenu premium) |
| `NOT_FOUND` | 404 | Ressource non trouvée |
| `RATE_LIMIT` | 429 | Trop de requêtes |
| `SERVER_ERROR` | 500 | Erreur serveur |

## 🔄 Pagination

### Format Standard

**Query Parameters:**
```
limit: Nombre d'éléments par page (défaut: 10, max: 100)
offset: Position de départ (défaut: 0)
```

**Response:**
```json
{
  "success": true,
  "data": {
    "items": [ /* ... */ ],
    "pagination": {
      "total": 150,
      "limit": 10,
      "offset": 0,
      "hasMore": true
    }
  }
}
```

## 📊 Statistiques Utilisateur

### GET /user/stats

Statistiques de l'utilisateur

**Response:**
```json
{
  "success": true,
  "data": {
    "stats": {
      "articlesRead": 45,
      "articlesSaved": 12,
      "readingTimeMinutes": 225,
      "favoriteCategory": "airlines",
      "joinedAt": "2025-01-15T10:00:00Z"
    }
  }
}
```

## 🔍 Suggestions de Recherche

### GET /search/suggestions

Suggestions de recherche

**Query Parameters:**
- `q` (string): Début du terme de recherche

**Response:**
```json
{
  "success": true,
  "data": {
    "suggestions": [
      "Ethiopian Airlines",
      "Ethiopian Aviation",
      "Ethiopian Cargo"
    ]
  }
}
```

## 🌐 Traductions Dynamiques

### GET /i18n/:lang

Récupérer les traductions (optionnel, peut être en local)

**Response:**
```json
{
  "success": true,
  "data": {
    "translations": {
      "common": {
        "next": "Next",
        "previous": "Previous"
      }
    }
  }
}
```

---

## 📝 Notes d'Implémentation

### Authentification

- Utiliser JWT pour l'authentification
- Token expire après 7 jours
- Refresh token pour renouvellement automatique

### Rate Limiting

- 100 requêtes par minute pour les utilisateurs authentifiés
- 20 requêtes par minute pour les visiteurs
- Header `X-RateLimit-Remaining` dans les réponses

### Caching

- Articles : Cache 5 minutes
- Catégories/Régions : Cache 1 heure
- Profil utilisateur : Cache 10 minutes

### Versioning

API versionnée via URL :
```
/api/v1/articles
/api/v2/articles (future version)
```

### WebSocket (Future)

Pour les notifications en temps réel :
```javascript
ws://api.newsaero.com/ws
```

---

Pour toute question sur l'API, contacter : api@newsaero.com

