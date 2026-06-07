import random

class MarkovPasswordGenerator:

    def __init__(self):
        self.model = {}

    def train(self, passwords):

        for password in passwords:

            password = "^" + password + "$"

            for i in range(len(password) - 1):

                current_char = password[i]
                next_char = password[i + 1]

                if current_char not in self.model:
                    self.model[current_char] = []

                self.model[current_char].append(next_char)

    # UPDATED FUNCTION
    def generate_password(self, start_text="", max_length=12):

        result = start_text

        # starting character
        if len(start_text) == 0:
            current_char = "^"
        else:
            current_char = start_text[-1]

        while len(result) < max_length:

            # if current char not found
            if current_char not in self.model:
                break

            next_chars = self.model[current_char]

            # random next character
            next_char = random.choice(next_chars)

            # stop token
            if next_char == "$":
                break

            result += next_char

            current_char = next_char

        return result