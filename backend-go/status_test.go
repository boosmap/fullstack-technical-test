package main

import "testing"

func TestCanTransition(t *testing.T) {
	cases := []struct {
		from, to string
		want     bool
	}{
		{"pending", "assigned", true},
		{"assigned", "in_transit", true},
		{"in_transit", "delivered", true},
		{"pending", "cancelled", true},
		{"assigned", "cancelled", true},
		{"in_transit", "cancelled", true},
		{"pending", "delivered", false},
		{"pending", "in_transit", false},
		{"delivered", "in_transit", false},
		{"delivered", "cancelled", false},
		{"delivered", "pending", false},
		{"cancelled", "pending", false},
		{"cancelled", "assigned", false},
	}

	for _, c := range cases {
		if got := canTransition(c.from, c.to); got != c.want {
			t.Errorf("canTransition(%q, %q) = %v, want %v", c.from, c.to, got, c.want)
		}
	}
}

func TestIsStatus(t *testing.T) {
	if !isStatus("pending") {
		t.Error("pending should be a valid status")
	}
	if isStatus("flying") {
		t.Error("flying should not be a valid status")
	}
}
