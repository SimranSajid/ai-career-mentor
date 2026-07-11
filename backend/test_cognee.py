import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'careermentor.settings')
django.setup()

import asyncio
import cognee

async def test():
    await cognee.remember(
        "Simran is skilled in Python, React, and SQL. She is targeting backend engineering roles.",
        dataset_name="test_profile"
    )
    results = await cognee.recall(
        query_text="What skills does Simran have?",
        datasets=["test_profile"]
    )
    print(results)

asyncio.run(test())