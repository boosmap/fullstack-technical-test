package main

import "testing"

func TestPaginate(t *testing.T) {
	cases := []struct {
		name                  string
		page, limit           int
		wantLimit, wantOffset int
	}{
		{"first page starts at offset 0", 1, 10, 10, 0},
		{"later pages", 3, 10, 10, 20},
		{"limit capped at 100", 1, 100000, 100, 0},
		{"page zero falls back to 1", 0, 10, 10, 0},
		{"negative page falls back to 1", -4, 10, 10, 0},
		{"zero limit falls back to default", 1, 0, 20, 0},
		{"negative limit falls back to default", 2, -1, 20, 20},
	}

	for _, c := range cases {
		gotLimit, gotOffset := paginate(c.page, c.limit)
		if gotLimit != c.wantLimit || gotOffset != c.wantOffset {
			t.Errorf("%s: paginate(%d, %d) = (%d, %d), want (%d, %d)",
				c.name, c.page, c.limit, gotLimit, gotOffset, c.wantLimit, c.wantOffset)
		}
	}
}
