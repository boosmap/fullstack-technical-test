package main

import (
	"database/sql"
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
	"time"
)

type delivery struct {
	ID           int       `json:"id"`
	Code         string    `json:"code"`
	CustomerName string    `json:"customerName"`
	Address      string    `json:"address"`
	Status       string    `json:"status"`
	EtaMinutes   *int      `json:"etaMinutes"`
	CreatedAt    time.Time `json:"createdAt"`
}

const deliveryColumns = "id, code, customer_name, address, status, eta_minutes, created_at"

type server struct {
	db *sql.DB
}

func writeJSON(w http.ResponseWriter, status int, body interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(body)
}

func writeError(w http.ResponseWriter, status int, message string) {
	writeJSON(w, status, map[string]string{"error": message})
}

func scanDelivery(row interface {
	Scan(dest ...interface{}) error
}) (delivery, error) {
	var d delivery
	err := row.Scan(&d.ID, &d.Code, &d.CustomerName, &d.Address, &d.Status, &d.EtaMinutes, &d.CreatedAt)
	return d, err
}

func (s *server) routes() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
	})
	mux.HandleFunc("/deliveries", s.listDeliveries)
	mux.HandleFunc("/deliveries/", s.deliveryByPath)
	return mux
}

func (s *server) listDeliveries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		writeError(w, http.StatusMethodNotAllowed, "method not allowed")
		return
	}

	page, _ := strconv.Atoi(r.URL.Query().Get("page"))
	limit, _ := strconv.Atoi(r.URL.Query().Get("limit"))
	take, offset := paginate(page, limit)

	rows, err := s.db.Query(
		"SELECT "+deliveryColumns+" FROM deliveries ORDER BY id LIMIT $1 OFFSET $2",
		take, offset,
	)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "database error")
		return
	}
	defer rows.Close()

	data := []delivery{}
	for rows.Next() {
		d, err := scanDelivery(rows)
		if err != nil {
			writeError(w, http.StatusInternalServerError, "database error")
			return
		}
		data = append(data, d)
	}
	writeJSON(w, http.StatusOK, map[string]interface{}{"data": data, "page": page, "limit": take})
}

// deliveryByPath routes /deliveries/{id}/status.
func (s *server) deliveryByPath(w http.ResponseWriter, r *http.Request) {
	parts := strings.Split(strings.Trim(strings.TrimPrefix(r.URL.Path, "/deliveries/"), "/"), "/")
	if len(parts) == 2 && parts[1] == "status" && r.Method == http.MethodPatch {
		s.updateStatus(w, r, parts[0])
		return
	}
	writeError(w, http.StatusNotFound, "not found")
}

func (s *server) updateStatus(w http.ResponseWriter, r *http.Request, rawID string) {
	id, err := strconv.Atoi(rawID)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid id")
		return
	}

	var body struct {
		Status string `json:"status"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil || !isStatus(body.Status) {
		writeError(w, http.StatusBadRequest, "invalid status")
		return
	}

	tx, err := s.db.Begin()
	if err != nil {
		writeError(w, http.StatusInternalServerError, "database error")
		return
	}
	defer tx.Rollback()

	var from string
	err = tx.QueryRow("SELECT status FROM deliveries WHERE id = $1 FOR UPDATE", id).Scan(&from)
	if err == sql.ErrNoRows {
		writeError(w, http.StatusNotFound, "delivery not found")
		return
	}
	if err != nil {
		writeError(w, http.StatusInternalServerError, "database error")
		return
	}

	if !canTransition(from, body.Status) {
		writeError(w, http.StatusConflict, "cannot move from "+from+" to "+body.Status)
		return
	}

	updated, err := scanDelivery(tx.QueryRow(
		"UPDATE deliveries SET status = $1 WHERE id = $2 RETURNING "+deliveryColumns,
		body.Status, id,
	))
	if err != nil {
		writeError(w, http.StatusInternalServerError, "database error")
		return
	}
	if _, err := tx.Exec("INSERT INTO delivery_events (delivery_id, status) VALUES ($1, $2)", id, body.Status); err != nil {
		writeError(w, http.StatusInternalServerError, "database error")
		return
	}
	if err := tx.Commit(); err != nil {
		writeError(w, http.StatusInternalServerError, "database error")
		return
	}
	writeJSON(w, http.StatusOK, updated)
}
