package main

import (
	"database/sql"
	"log"
	"net/http"

	_ "github.com/lib/pq"
)

func main() {
	db, err := sql.Open("postgres", databaseURL())
	if err != nil {
		log.Fatalf("startup failed: %v", err)
	}
	// Fail fast if the database is not reachable.
	if err := db.Ping(); err != nil {
		log.Fatalf("startup failed: %v", err)
	}

	s := &server{db: db}
	log.Printf("API listening on :%s", port())
	log.Fatal(http.ListenAndServe(":"+port(), s.routes()))
}
