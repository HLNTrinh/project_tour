# Tour Booking

## Backend

The Spring Boot backend is in `backend/` and uses Java 17.

Run it from the `backend/` directory:

```powershell
.\mvnw.cmd spring-boot:run
```

MongoDB must be available at `mongodb://localhost:27017/tour_booking`.
Set the `JWT_SECRET` environment variable before starting the application.
