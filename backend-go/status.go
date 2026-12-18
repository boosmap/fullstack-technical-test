package main

var allowedTransitions = map[string][]string{
	"pending":    {"assigned", "cancelled"},
	"assigned":   {"in_transit", "cancelled"},
	"in_transit": {"delivered", "cancelled"},
	"delivered":  {"in_transit", "cancelled"},
	"cancelled":  {},
}

func isStatus(value string) bool {
	_, ok := allowedTransitions[value]
	return ok
}

func canTransition(from, to string) bool {
	for _, next := range allowedTransitions[from] {
		if next == to {
			return true
		}
	}
	return false
}
