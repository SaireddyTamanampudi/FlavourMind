
from pathlib import Path
import pandas as pd

# Data folder location
DATA = Path(__file__).resolve().parent / "data"

# Input and output CSV files
source = DATA / "missing_instructions_review.csv"
output = DATA / "instructions_draft.csv"

# Read CSV as strings to avoid Pandas4Warning
df = pd.read_csv(source, dtype=str).fillna("")

# Pulihora cooking instructions
pulihora_steps = (
    "1. Cook rice and allow it to cool. "
    "2. Soak tamarind and extract the pulp. "
    "3. Heat oil and fry mustard seeds, chana dal, "
    "urad dal and peanuts. "
    "4. Add chillies, curry leaves and turmeric. "
    "5. Add tamarind pulp and salt, then cook. "
    "6. Mix the tamarind mixture with cooked rice. "
    "7. Rest briefly before serving."
)

# Find Pulihora recipe
mask = (
    df["recipe_name"].astype(str).str.strip().str.lower()
    == "pulihora"
)

# Add instructions
df.loc[mask, "instructions"] = pulihora_steps
df.loc[mask, "review_status"] = "draft"

# Save updated recipes
df.to_csv(
    output,
    index=False,
    encoding="utf-8-sig"
)

# Display results
print("PULIHORA INSTRUCTIONS ADDED!")
print("Total recipes:", len(df))

print(
    "Recipes with instructions:",
    df["instructions"].astype(str).str.strip().ne("").sum()
)

print(
    "Remaining recipes:",
    df["instructions"].astype(str).str.strip().eq("").sum()
)

print("Saved to:", output)
print("Original CSV unchanged.")
