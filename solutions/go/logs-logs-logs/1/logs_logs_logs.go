package logs

import (
	"unicode/utf8"
	//"fmt"
	//"strings"
)

// Maps a Unicode code point to a string
//type RuneToString map[rune]string

// Application identifies the application emitting the given log.
func Application(log string) string {

	//	strMap := RuneToString{
	//	'\u2757': "recommendation", // Matches ❗ (U+2757)
	//.snapshots/'\U0001F50D': "warning",  // Matches ⚠ (U+26A0) 0x1F50D
	//.snapshots/	'\u2600': "weather",	// 0x2600: "weather" because rune = int32
	//}

	//logLine := "2026-12-12 17:44:00 ERROR: Disk full \u2757 check server"

	// range over a string yields (byteIndex, rune) from left to right
	for _, r := range log {
	//	if label, found := strMap[r]; found {
	//		//fmt.Printf("Found %c (U+%04X) at byte index %d -> %s\n", r, r, byteIdx, label)

	// "_" ignores the byte index; "r" is each decoded rune
	//for _, r := range log {
		if r == '\u2757' {
			return "recommendation"
		}
		if r == '\U0001F50D' {
			return "search"
		}
		if r == '\u2600' {
			return "weather"
		}
	}

	return "default"
}

// Replace replaces all occurrences of old with new, returning the modified log
// to the caller.
func Replace(log string, oldRune, newRune rune) string {
	//newLog := ""
	//var b strings.Builder
	runes := []rune(log)
	for i, r := range runes {
		if r == oldRune {
			runes[i] = newRune
		}
	}
	return string(runes)
}

// WithinLimit determines whether or not the number of characters in log is
// within the limit.
func WithinLimit(log string, limit int) bool {
	//stringLength := len(log)
	numberOfRunes := utf8.RuneCountInString(log)
	if numberOfRunes <= limit {
		return true
	} else {
		return false
	}
}
