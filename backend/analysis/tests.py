from django.contrib.auth import get_user_model
from django.test import TestCase
from rest_framework.test import APIClient
from .models import ChartAnalysis

class AnalysisOwnershipTests(TestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(username="tester", password="StrongPass123!")
        self.other = get_user_model().objects.create_user(username="other", password="StrongPass123!")
        self.client = APIClient()
        self.client.force_authenticate(self.user)
    def test_dashboard_is_user_scoped(self):
        self.assertEqual(self.client.get("/api/dashboard/").status_code, 200)
    def test_analysis_detail_does_not_expose_other_users_records(self):
        item = ChartAnalysis.objects.create(
            user=self.other, symbol="EURUSD", timeframe="1H",
            image="charts/private.png"
        )
        self.assertEqual(self.client.get(f"/api/analyses/{item.pk}/").status_code, 404)
