import unittest

from fastapi.testclient import TestClient
from pydantic import ValidationError

from app.core.config import Settings
from app.core.security import create_access_token
from app.main import app


class SecurityHeadersTests(unittest.TestCase):
    def test_api_responses_include_security_headers(self):
        with TestClient(app) as client:
            for route in ("/", "/api/health", "/api/does-not-exist"):
                response = client.get(route)
                self.assertEqual(response.headers["x-content-type-options"], "nosniff")
                self.assertEqual(response.headers["x-frame-options"], "DENY")
                self.assertIn("frame-ancestors 'none'", response.headers["content-security-policy"])

    def test_jwt_algorithm_is_fixed_and_tokens_still_work(self):
        token = create_access_token({"sub": "123"})
        self.assertEqual(token.split(".")[0][:2], "ey")
        with self.assertRaises(ValidationError):
            Settings(_env_file=None, JWT_ALGORITHM="none")


if __name__ == "__main__":
    unittest.main()
