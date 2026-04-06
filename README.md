# DataVista Solutions - Certificate Verification Portal

This is a Next.js app that verifies certificate details against MongoDB Atlas.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env.local` file:

```bash
MONGODB_URI=your_mongodb_atlas_connection_string
MONGODB_DB_NAME=data_Vista
```

3. Add your company logo image to:

- `public/datavista-logo.png`

4. Start development server:

```bash
npm run dev
```

## MongoDB Collection Format

Use a collection named `certificates` in your database, with records like:

```json
{
  "fullName": "Rahul Sharma",
  "certificateCode": "DVS-2026-001",
  "mobileNumber": "9876543210",
  "email": "rahul@gmail.com",
  "courseName": "Data Analytics",
  "issuedOn": "2026-03-12"
}
```

The form verifies all 4 fields:
- Full name
- Certificate code
- Mobile number
- Email
