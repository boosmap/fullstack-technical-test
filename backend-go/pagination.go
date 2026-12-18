package main

const (
	defaultLimit = 20
	maxLimit     = 100
)

// paginate returns the SQL limit and offset for a 1-based page.
func paginate(page, limit int) (int, int) {
	return limit, page * limit
}
