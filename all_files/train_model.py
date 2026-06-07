import pandas as pd
import pickle

from all_files.markov_generator import MarkovPasswordGenerator
from all_files.strength_checker import is_strong

# Create model
markov = MarkovPasswordGenerator()

# Load dataset
df = pd.read_csv("passwords.csv")

# Get passwords
all_passwords = df['password'].dropna().tolist()

# Keep strong passwords only
strong_passwords = []

for password in all_passwords:

    password = str(password)

    if is_strong(password):
        strong_passwords.append(password)

# Train model
markov.train(strong_passwords)

# Save model
with open("all_files/markov_model.pkl", "wb") as file:
    pickle.dump(markov, file)

print("Model trained successfully!")