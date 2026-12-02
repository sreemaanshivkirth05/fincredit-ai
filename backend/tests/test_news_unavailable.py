import unittest
from unittest.mock import patch

from fastapi import FastAPI
from fastapi.testclient import TestClient

from app.api.news import router


class UnavailableTicker:
    @property
    def news(self):
        raise RuntimeError("upstream news service unavailable")


class NewsUnavailableTests(unittest.TestCase):
    def test_upstream_outage_returns_explicit_empty_state(self):
        app = FastAPI()
        app.include_router(router, prefix="/api")
        client = TestClient(app)

        with patch("app.services.news_service.yf.Ticker", return_value=UnavailableTicker()):
            response = client.get("/api/news/amzn?limit=8")

        self.assertEqual(response.status_code, 200, response.text)
        result = response.json()
        self.assertEqual(result["ticker"], "AMZN")
        self.assertEqual(result["news"], [])
        self.assertEqual(result["count"], 0)
        self.assertFalse(result["available"])
        self.assertIn("temporarily unavailable", result["message"])
        self.assertNotIn("upstream news service unavailable", response.text)


if __name__ == "__main__":
    unittest.main()
