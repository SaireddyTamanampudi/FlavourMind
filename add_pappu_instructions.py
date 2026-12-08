
from pathlib import Path
import pandas as pd

DATA = Path(__file__).resolve().parent / "data"

source = DATA / "instructions_draft.csv"
output = DATA / "instructions_draft.csv"

df = pd.read_csv(source, dtype=str).fillna("")

recipes = {
    "Gongura Pappu": (
        "1. Wash toor dal and cook with turmeric until soft. "
        "2. Wash and chop gongura leaves. "
        "3. Cook gongura with green chillies until tender. "
        "4. Mix the cooked dal with gongura and salt. "
        "5. Heat oil, add mustard seeds, cumin, garlic "
        "and dried red chillies. "
        "6. Pour the tempering over the dal and simmer briefly."
    ),

    "Palakura Pappu": (
        "1. Wash toor dal and cook until soft. "
        "2. Wash and chop spinach leaves. "
        "3. Cook spinach with onion, green chillies "
        "and turmeric. "
        "4. Add cooked dal and salt. "
        "5. Mash gently and simmer. "
        "6. Prepare tempering with mustard seeds, "
        "cumin, garlic and dried red chillies. "
        "7. Add tempering and serve."
    ),

    "Dosakaya Pappu": (
        "1. Wash toor dal and cook until soft. "
        "2. Peel and chop dosakaya, removing seeds "
        "if necessary. "
        "3. Cook dosakaya with green chillies "
        "and turmeric until tender. "
        "4. Add cooked dal and salt. "
        "5. Mash lightly and simmer. "
        "6. Prepare tempering with mustard seeds, "
        "cumin, garlic and curry leaves. "
        "7. Mix and serve."
    ),

    "Mamidikaya Pappu": (
        "1. Wash toor dal and cook until soft. "
        "2. Peel and chop raw mango. "
        "3. Cook mango pieces with turmeric "
        "and green chillies until tender. "
        "4. Add cooked dal and salt. "
        "5. Simmer until flavours combine. "
        "6. Heat oil and prepare tempering with "
        "mustard seeds, cumin, garlic and curry leaves. "
        "7. Add tempering and serve."
    ),

    "Mudda Pappu": (
        "1. Wash toor dal thoroughly. "
        "2. Cook dal with sufficient water "
        "until completely soft. "
        "3. Mash the cooked dal until smooth. "
        "4. Add salt according to taste. "
        "5. Serve warm with rice and a little ghee."
    )
}

updated = 0

for name, steps in recipes.items():
    mask = (
        df["recipe_name"].str.strip().str.casefold()
        == name.casefold()
    )

    if mask.sum() == 1:
        df.loc[mask, "instructions"] = steps
        df.loc[mask, "review_status"] = "draft"
        updated += 1
    else:
        print("CHECK RECIPE NAME:", name)

df.to_csv(
    output,
    index=False,
    encoding="utf-8-sig"
)

completed = df["instructions"].str.strip().ne("").sum()

print("PAPPU RECIPE INSTRUCTIONS ADDED!")
print("New recipes updated:", updated)
print("Total recipes:", len(df))
print("Recipes with instructions:", completed)
print("Remaining:", len(df) - completed)
print("Saved to:", output)
