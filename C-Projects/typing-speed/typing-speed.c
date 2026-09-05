#include <stdio.h>
#include <string.h>
#include <sys/time.h>
#include <stdbool.h>

char *txt = "the quick brown fox jumps over the lazy dog";

typedef unsigned long int timestamp;

// returns the current timestamp in microseconds
timestamp get_micros() {
  struct timeval tv;
  if (gettimeofday(&tv, NULL)) {
    perror("Getting time failed.");
    return -1;
  }
  return (tv.tv_sec * 1000 * 1000 + tv.tv_usec);
}

int get_word_count(char *s) {
  int counter = 0;
  bool inside_word = false;

  for (int i = 0; i < strlen(s); i++) {
    if (s[i] == ' ' && inside_word == true) {
      inside_word = false; 
    }
    else if (s[i] != ' ' && inside_word == false) {
      inside_word = true;
      counter++;
    }
  }
  return counter;
}

int main() {
  printf("Type: \"%s\"\n", txt);

  char typed_buffer[100];
  
  timestamp start_time = get_micros();
  fgets(typed_buffer, sizeof(typed_buffer), stdin);
  timestamp end_time = get_micros();

  int input_len = strlen(typed_buffer);
  typed_buffer[input_len - 1] = '\0';

  double time_taken = (double)(end_time - start_time) / 60000000;

  int words_typed = get_word_count(typed_buffer);

  double raw_wpm = words_typed / time_taken;

  printf("Raw Wpm: %.2lf\n", raw_wpm);

  return 0;
}
